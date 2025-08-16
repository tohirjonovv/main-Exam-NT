import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarsService } from './cars.service';
import { CarsController } from './cars.controller';
import { Car } from './entities/car.entity';
import { Category } from '../categories/entities/category.entity';
import { Rating } from '../ratings/entities/rating.entity';
import { User } from '../users/entities/user.entity';
import { RentalHistory } from 'src/rental-history/entities/rental-history.entity';

// import { JwtAuthGuard } from 'src/auth/guards/jwt-auth/jwt-auth.guard';
// import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
// import { Roles } from 'src/decorators/role.decorators';
// import { UserRole } from 'src/common/enums/user-role.enum'; 
// import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
// import { AuthJwtPayload } from 'src/auth/types/auth-jwtPayload';
// import { IsEmail, IsEnum, IsInt } from 'class-validator';
import { config } from 'dotenv';
config();

@Module({
  imports: [TypeOrmModule.forFeature([Car, Category, RentalHistory, Rating, User])],
  controllers: [CarsController],
  providers: [CarsService],
  exports: [CarsService],
})
export class CarsModule {}
