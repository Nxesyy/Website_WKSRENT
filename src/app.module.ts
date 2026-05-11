import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { PaymentModule } from './payment/payment.module';
import { TimeSlotsModule } from './time-slots/time-slots.module';
import { SpaceModule } from './space/space.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { BcryptModule } from './bcrypt/bcrypt.module';
import { AuthAdminModule } from './auth-admin/auth-admin.module';

import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), UserModule, PaymentModule, TimeSlotsModule, SpaceModule, AuthModule, PrismaModule, BcryptModule, AuthAdminModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
