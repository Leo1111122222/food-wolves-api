import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
   return 'Wolves Sanctuary API is running';
  }
}
