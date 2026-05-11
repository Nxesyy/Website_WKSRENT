import { Controller, Post, Body, ValidationPipe, UsePipes } from '@nestjs/common';
import { AuthAdminService } from './auth-admin.service';
import { authAdmin } from './dto/auth-admin.dto';
import FormatValidation from 'src/helper/validation-format';
import { Roles } from 'src/helper/role-guard';

@Controller('auth-admin')
export class AuthAdminController {
  constructor(private readonly authAdminService: AuthAdminService) {}

  @Post()
  @UsePipes(new ValidationPipe({exceptionFactory: FormatValidation}))
  @Roles('ADMIN')
  create(@Body() auth: authAdmin) {
    return this.authAdminService.create(auth);
  }

 
}
