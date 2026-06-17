import { Body, Controller, Post } from '@nestjs/common';

import { CreateOrderPayload, OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() payload: CreateOrderPayload) {
    return this.ordersService.create(payload);
  }
}
