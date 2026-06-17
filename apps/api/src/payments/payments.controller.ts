import { Body, Controller, Post } from '@nestjs/common';

import { CreateCheckoutPayload, PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('checkout')
  createCheckout(@Body() payload: CreateCheckoutPayload) {
    return this.paymentsService.createCheckout(payload);
  }
}
