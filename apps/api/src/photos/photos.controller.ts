import { Body, Controller, Post } from '@nestjs/common';

import { CreateUploadUrlPayload, PhotosService } from './photos.service';

@Controller('photos')
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}

  @Post('upload-url')
  createUploadUrl(@Body() payload: CreateUploadUrlPayload) {
    return this.photosService.createUploadUrl(payload);
  }
}
