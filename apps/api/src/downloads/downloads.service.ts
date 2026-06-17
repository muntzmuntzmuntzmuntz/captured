import { Injectable } from '@nestjs/common';

import { StorageService } from '../storage/storage.service';

@Injectable()
export class DownloadsService {
  constructor(private readonly storageService: StorageService) {}

  findMyPhotos() {
    return {
      items: [
        {
          photoId: 'photo-placeholder-1',
          title: 'Finish line burst',
          status: 'READY'
        }
      ]
    };
  }

  downloadPhoto(photoId: string) {
    const objectKey = `clear/${photoId}.jpg`;

    return {
      photoId,
      ...this.storageService.createSignedDownloadUrl(objectKey)
    };
  }
}
