import { Injectable } from '@nestjs/common';

@Injectable()
export class WebhooksService {
  handlePaymongoWebhook(
    payload: Record<string, unknown>,
    headers: Record<string, string | string[] | undefined>
  ) {
    // TODO: Verify the PayMongo webhook signature before trusting any payment state change.
    return {
      message: 'PayMongo webhook placeholder',
      received: true,
      headerKeys: Object.keys(headers),
      payload
    };
  }
}
