import { IsEmail, IsNotEmpty, IsString, MinLength, Matches, IsEnum, IsOptional } from 'class-validator';
import { Role } from '@prisma/client';
import { MESSAGES } from '../../../common/constants';

export class RegisterDto {
  @IsEmail({}, { message: MESSAGES.VALIDATION.EMAIL_INVALID })
  @IsNotEmpty({ message: MESSAGES.VALIDATION.EMAIL_REQUIRED })
  email: string;

  @IsString()
  @IsNotEmpty({ message: MESSAGES.VALIDATION.PASSWORD_REQUIRED })
  @MinLength(8, { message: MESSAGES.VALIDATION.PASSWORD_MIN_LENGTH })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    message: MESSAGES.VALIDATION.PASSWORD_WEAK,
  })
  password: string;

  @IsEnum(Role, { message: MESSAGES.VALIDATION.ROLE_INVALID })
  @IsOptional()
  role?: Role;
}
