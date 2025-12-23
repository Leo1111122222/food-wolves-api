import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register/register.dto';
import { RegisterResponseDto } from './dto/user-response.dto';
import { MESSAGES } from '../common/constants';
import * as bcrypt from 'bcrypt';
import { Role } from '@prisma/client';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);
  private readonly SALT_ROUNDS = 10;

  constructor(private readonly prisma: PrismaService) {}

  async register(dto: RegisterDto): Promise<RegisterResponseDto> {
    try {
      // التحقق من وجود المستخدم
      const existingUser = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });

      if (existingUser) {
        throw new ConflictException(MESSAGES.USER.EMAIL_EXISTS);
      }

      // تشفير كلمة المرور
      const hashedPassword = await bcrypt.hash(dto.password, this.SALT_ROUNDS);

      // إنشاء المستخدم
      const user = await this.prisma.user.create({
        data: {
          email: dto.email,
          password: hashedPassword,
          role: dto.role || Role.RANGER,
        },
        select: {
          id: true,
          email: true,
          role: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      this.logger.log(`تم إنشاء مستخدم جديد: ${user.email}`);

      return {
        success: true,
        message: MESSAGES.USER.CREATED,
        data: user,
      };
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }

      this.logger.error('خطأ في إنشاء المستخدم:', error);
      throw new InternalServerErrorException(MESSAGES.USER.CREATION_ERROR);
    }
  }
}
