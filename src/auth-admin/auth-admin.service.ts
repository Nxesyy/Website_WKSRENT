import { Injectable } from '@nestjs/common';
import { authAdmin } from './dto/auth-admin.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthAdminService {
  constructor ( 
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService) {}
  
    async create(authAdminDto: authAdmin) {
    try{
      const { email, password } = authAdminDto
      const authAdmin = await this.prisma.user.findFirst({
        where: {
          email,
          password,
        }
      })
      if(!authAdmin){
        return {
          success: false,
          message: "Email atau password salah",
          data: null
        }
      }
      const token = this.jwt.sign({
        id : authAdmin.id, name: authAdmin.name, role: authAdmin.role
      })
      return {
        success: true,
        message: "Authentication dari admin berhasil dibuat",
        data: {token, name: authAdmin.name, role: authAdmin.role}
      }
    }catch(error){
      return {
        success: false,
        message: `Gagal membuat authentication admin ${error.message}`,
      }
    }
  }
}
