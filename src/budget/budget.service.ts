import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import { join } from 'path';

@Injectable()
export class BudgetService implements OnModuleInit {
  private budget = 0;
  private readonly filePath = join(process.cwd(), 'files', 'budget.txt');

  async onModuleInit() {
    await this.load();
  }

  private async load() {
    const myBudget = await fs.promises.readFile(this.filePath, 'utf-8');
    this.budget = Number(myBudget.trim());

    if (isNaN(this.budget)) {
      throw new Error('Invalid budget value in file');
    }
  }

  getBudget(): number {
    return this.budget;
  }

  async buy(amount: number): Promise<void> {
    if (amount <= 0) {
      throw new Error('Amount must be positive');
    }

    if (this.budget < amount) {
      throw new Error('Insufficient budget');
    }

    this.budget -= amount;
    await this.persist()
   
  }  private async persist() {
    await fs.promises.writeFile(
      this.filePath,
      String(this.budget),
      'utf-8',
    );
  }
}
