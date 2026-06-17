import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getCurrentUserPlaceholder() {
    return {
      id: 'user-placeholder',
      role: 'CUSTOMER'
    };
  }
}
