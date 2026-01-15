import { Body, Controller, Post } from '@nestjs/common';
import { PurchaseService } from './purchase.service';
import { PurchaseDto } from './purchase.dto';

@Controller('transactions')
export class PurchaseController {
  constructor(private readonly purchase: PurchaseService) {}

  @Post('purchase')
  async buy(@Body() dto: PurchaseDto[]) {
    return this.purchase.purchase(dto);
  }}