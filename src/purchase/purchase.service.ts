import { Injectable } from '@nestjs/common';
import { PurchaseDto } from './purchase.dto';
import { BudgetService } from 'src/budget/budget.service';
import { join } from 'path';
import * as fs from 'fs';

@Injectable()
export class PurchaseService {
  constructor(
    private readonly budget: BudgetService,
    private readonly filePath = join(process.cwd(), 'files', 'items.json'),
  ) {}

  async purchase(purchase: PurchaseDto[]) {
    const totalSpent = purchase.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0,
    );
    
    const responseItem: {
      itemId: string;
      name: string;
      spent: number;
    }[] = [];

    for (const dto of purchase){
        await this.budget.buy(totalSpent);
        
        const items = await fs.promises.readFile(this.filePath, 'utf-8');
        const itemsDB = JSON.parse(items)
        const existing = itemsDB.findIndex(dto.itemId);
    
        if (existing!==-1) {
          itemsDB[existing].quantity += dto.quantity;
    
        } else {
          itemsDB.push({
            itemId: dto.itemId,
            name: dto.name,
            type:dto.type,
            quantity: dto.quantity,
            price:dto.price,
            hasImage:false
    
          });
        }
         responseItem.push({
          itemId: dto.itemId,
          name: dto.name,
          spent: dto.price * dto.quantity,
        });
      
        JSON.stringify(itemsDB)
        await fs.promises.writeFile(this.filePath,itemsDB,'utf-8')
    


     
    }return responseItem;
}}


    
    
    
  

    