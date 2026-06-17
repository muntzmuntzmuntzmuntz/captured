import { Body, Controller, Headers, Post } from '@nestjs/common';

import { WebhooksService } from './webhooks.service';

@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post('paymongo')
  handlePaymongoWebhook(
    @Body() payload: Record<string, unknown>,
    @Headers() headers: Record<string, string | string[] | undefined>
  ) {
    return this.webhooksService.handlePaymongoWebhook(payload, headers);
  }
}
