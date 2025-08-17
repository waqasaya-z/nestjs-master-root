import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  AdministrationAppDataSource,
  CommonAppDataSource,
} from '../../shared-database-map/src/index';

@Module({
  imports: [
    TypeOrmModule.forRoot(AdministrationAppDataSource.options),
    TypeOrmModule.forRoot(CommonAppDataSource.options),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
