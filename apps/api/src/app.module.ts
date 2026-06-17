import { Module } from '@nestjs/common';

import { AuthModule } from './auth/auth.module';
import { DownloadsModule } from './downloads/downloads.module';
import { EventsModule } from './events/events.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';
import { PhotosModule } from './photos/photos.module';
import { PrismaModule } from './prisma/prisma.module';
import { StorageModule } from './storage/storage.module';
import { UsersModule } from './users/users.module';
import { WebhooksModule } from './webhooks/webhooks.module';

@Module({
  imports: [
    PrismaModule,
    StorageModule,
    AuthModule,
    UsersModule,
    EventsModule,
    PhotosModule,
    OrdersModule,
    PaymentsModule,
    WebhooksModule,
    DownloadsModule
  ]
})
export class AppModule {}
