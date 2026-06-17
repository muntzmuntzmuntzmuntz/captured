import { Controller, Get, Param } from '@nestjs/common';

import { DownloadsService } from './downloads.service';

@Controller()
export class DownloadsController {
  constructor(private readonly downloadsService: DownloadsService) {}

  @Get('my/photos')
  findMyPhotos() {
    // TODO: Secure this route with JWT auth and resolve the customer from the access token.
    return this.downloadsService.findMyPhotos();
  }

  @Get('photos/:id/download')
  downloadPhoto(@Param('id') id: string) {
    // TODO: Validate PhotoAccess ownership before returning a signed download URL.
    return this.downloadsService.downloadPhoto(id);
  }
}
