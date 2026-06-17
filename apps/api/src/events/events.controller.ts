import { Body, Controller, Get, Param, Post } from '@nestjs/common';

import { CreateEventPayload, EventsService } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findAll() {
    return this.eventsService.findAll();
  }

  @Post()
  create(@Body() payload: CreateEventPayload) {
    // TODO: Protect this route with admin-only role guards.
    return this.eventsService.create(payload);
  }

  @Get(':slug/photos')
  findPhotosByEventSlug(@Param('slug') slug: string) {
    return this.eventsService.findPhotosByEventSlug(slug);
  }
}
