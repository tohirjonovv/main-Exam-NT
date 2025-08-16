import { UserRole } from 'src/common/enums/user-role.enum';
import { AuthJwtPayload } from 'src/auth/types/auth-jwtPayload';
import { User } from 'src/users/entities/user.entity';
import { IsEmail, IsEnum, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { config } from 'dotenv';
config();

export interface AuthJwtPayload {
  sub: number;
  role: UserRole;
}
