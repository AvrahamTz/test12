import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ItemsModule } from './items/items.module';
import { BudgetModule } from './budget/budget.module';
import { PurchaseModule } from './purchase/purchase.module';
import { PurchaseController } from './purchase/purchase.controller';
import { BudgetService } from './budget/budget.service';
import { PurchaseService } from './purchase/purchase.service';
import { ImageModule } from './image/image.module';

@Module({
  imports: [ItemsModule, BudgetModule, PurchaseModule, ImageModule],
  controllers: [AppController,PurchaseController],
  providers: [AppService,BudgetService,PurchaseService],
})
export class AppModule {}
