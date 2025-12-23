import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  data: T;
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, Response<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    return next.handle().pipe(
      map((data) => {
        // إذا كانت البيانات تحتوي على success، نعيدها كما هي
        if (data && typeof data === 'object' && 'success' in data) {
          return data;
        }
        // وإلا نلفها في response object
        return {
          success: true,
          data,
        };
      }),
    );
  }
}
