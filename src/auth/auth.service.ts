import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) { }

  // Register
  async registerUser(registerDto: RegisterDto) {
    try {
      const { name, email, phone, password } = registerDto
      const hashedPassword = await bcrypt.hash(registerDto.password, 10);
      const user = await this.prisma.user.create({
        data: {
          name,
          email,
          phone,
          password: hashedPassword,
          role: 'USER'
        }
      })
      return {
        success: true,
        message: "Akun berhasil terdaftar",
        data: user
      }
    } catch (error) {
      console.log(error)
      if (error.code === 'P2002') {
        return {
          success: false,
          message: 'This account already exists, please use another email',
        }
      }
      throw error;
    }
  }

  async registerOwner(registerDto: RegisterDto) {
    try {
      const { name, email, phone } = registerDto
      const hashedPassword = await bcrypt.hash(registerDto.password, 5);
      const user = await this.prisma.user.create({
        data: {
          name,
          email,
          phone,
          password: hashedPassword,
          role: 'OWNER'
        }
      })
      return {
        success: true,
        message: "Akun owner berhasil terdaftar",
        data: user
      }
    } catch (error) {
      console.log(error)
      if (error.code === 'P2002') {
        return {
          success: false,
          message: 'This account already exists, please use another email',
        }
      }
      throw error;
    }
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: email.trim(),
      },
    });

    if (!user) {
      throw new UnauthorizedException('Email tidak ditemukan');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('Akun Anda dinonaktifkan. Silakan hubungi admin.');
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Password salah');
    }

    return user;
  }

  async login(loginDto: LoginDto) {
    const user = await this.validateUser(
      loginDto.email,
      loginDto.password,
    );

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const access_token = await this.jwtService.signAsync(
      payload,
    );

    return {
      success: true,
      message: 'Login berhasil',
      data: {
        token: access_token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        }
      }
    };
  }
}
