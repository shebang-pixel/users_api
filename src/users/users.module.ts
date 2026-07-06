import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

@Module({
  imports: [
    // make user repo available to inject in this module
    TypeOrmModule.forFeature([User]),
  ],
  controllers: [UsersController], //routes handled by this module
  providers: [UsersService], //injectables owned by the module
})
export class UsersModule {}
