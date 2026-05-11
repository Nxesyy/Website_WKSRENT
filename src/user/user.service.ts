import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { stat } from 'fs';
import { error } from 'console';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    try{
      const user = await this.prisma.user.findMany({
        select:{
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          createdAt: true,
        }
      })
      return{
        success: true,
        message: "Data berhasil diambil",
        data: user,
      }
    }catch(error){
      return{
        success:false,
        message: `Gagal mengambil data ${error.message}`,
        error: error.message,
      }
    }
  }

  async findOne(id: number) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          createdAt: true,
        },
      });
      if (!user) {
        return {
          success: false,
          message: "User tidak ditemukan",
        };
      }
      return {
        success: true,
        message: "Data berhasil diambil",
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: `Gagal mengambil data ${error.message}`,
        error: error.message,
      };
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const user = await this.prisma.user.update({
        where: { id },
        data: updateUserDto,
      });
      return {
        success: true,
        message: "Data berhasil diupdate",
        data: user,
      };
    } catch (error) {
      return {
        success: false,
        message: `Gagal mengupdate data ${error.message}`,
        error: error.message,
      };
    }
  }

  async remove(id: number) {
    try {
      const user = await this.prisma.user.findUnique({
        where: {
          id: id
        }
      })
      if(!user){
        return{
          success: false,
          message: "User tidak ditemukan",
        }
      }
      await this.prisma.user.delete({
        where: { id: id },
      });
      return {
        success: true,
        message: "User berhasil dihapus",
        data: user
      };
    } catch (error) {
      return {
        success: false,
        message: `Gagal menghapus user ${error.message}`,
        error: error.message,
      };
    }
  }
}
