import { Injectable } from '@nestjs/common';

import { StorageService } from '../storage/storage.service';

export class CreateUploadUrlPayload {
  eventId!: string;
  filename!: string;
  contentType!: string;
}

@Injectable()
export class PhotosService {
  constructor(private readonly storageService: StorageService) {}

  createUploadUrl(payload: CreateUploadUrlPayload) {
    const objectKey = `${payload.eventId}/${Date.now()}-${payload.filename}`;

    // TODO: Enforce photographer ownership, open-event checks, and issue Cloudflare R2 signed upload URLs.
    // TODO: Generate watermarked images and thumbnails with Sharp after the original upload is confirmed.
    return {
      message: 'Upload URL placeholder',
      uploadTarget: this.storageService.createSignedUploadUrl(objectKey),
      payload
    };
  }
}
