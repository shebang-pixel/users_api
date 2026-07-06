import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    UsersModule, //register users module
    // setup db connection for the whole app
    TypeOrmModule.forRoot({
      // DB config
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'neo',
      password: 'password',
      database: 'dawit_demo',
      autoLoadEntities: true,
      synchronize: true,
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
