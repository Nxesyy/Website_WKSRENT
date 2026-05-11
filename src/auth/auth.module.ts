import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { JWTStrategy } from '../helper/jwt-strategy';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { BcryptService } from 'src/bcrypt/bcrypt.service';

@Module({
  imports: [
    PrismaModule,
    ConfigModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || `secret-word`,
      signOptions: { expiresIn: Number(process.env.JWT_EXPIRATION_IN) || 3600 }
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, BcryptService, JWTStrategy],
})
export class AuthModule { }
