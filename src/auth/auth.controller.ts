import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, ValidationPipe, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import FormatValidation from 'src/helper/validation-format';
import { RegisterDto } from './dto/register.dto';
import { AuthGuard } from '@nestjs/passport';
import { RoleGuard, Roles } from 'src/helper/role-guard';
import { LoginDto } from './dto/login.dto';


@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UsePipes(new ValidationPipe({exceptionFactory: FormatValidation}))
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles('ADMIN')
  register(@Body() register: RegisterDto) {
    return this.authService.registerUser(register);
  }

  @Post('register-owner')
  @UsePipes(new ValidationPipe({exceptionFactory: FormatValidation}))
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Roles('ADMIN')
  registerOwner(@Body() register: RegisterDto) {
    return this.authService.registerOwner(register);
  }

  @Post('login')
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

}