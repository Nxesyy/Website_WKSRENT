import { Module } from '@nestjs/common';
import { AuthAdminService } from './auth-admin.service';
import { AuthAdminController } from './auth-admin.controller';
import { JWTStrategy } from 'src/helper/jwt-strategy';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule } from '@nestjs/config';

@Module({
  controllers: [AuthAdminController],
  providers: [AuthAdminService, JWTStrategy],
  imports: [
    PrismaModule,
    ConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.register({
          secret: process.env.JWT_SECRET || `secret-word`,
          signOptions: { expiresIn: Number(process.env.JWT_EXPIRATION_IN) || 3600 }
        })
  ]
})
export class AuthAdminModule {}
