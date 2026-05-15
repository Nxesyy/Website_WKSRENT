import { Controller, Post, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import FormatValidation from 'src/helper/validation-format';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  register(@Body() registerDto: RegisterDto) {
    return this.authService.registerUser(registerDto);
  }

  @Post('register-owner')
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  registerOwner(@Body() registerDto: RegisterDto) {
    return this.authService.registerOwner(registerDto);
  }

  @Post('login')
  @UsePipes(new ValidationPipe({ exceptionFactory: FormatValidation }))
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
}