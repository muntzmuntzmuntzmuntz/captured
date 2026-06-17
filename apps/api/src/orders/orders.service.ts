import { Injectable } from '@nestjs/common';

export class CreateOrderPayload {
  customerId!: string;
  eventId!: string;
  photoIds!: string[];
  amount!: number;
}

@Injectable()
export class OrdersService {
  create(payload: CreateOrderPayload) {
    return {
      message: 'Order creation placeholder',
      payload,
      status: 'PENDING'
    };
  }
}
