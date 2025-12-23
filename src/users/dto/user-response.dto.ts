import { Role } from '@prisma/client';

export class UserResponseDto {
  id: string;
  email: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export class RegisterResponseDto {
  success: boolean;
  message: string;
  data: UserResponseDto;
}
