import { Injectable } from '@nestjs/common';
import { CreateSpaceDto } from './dto/create-space.dto';
import { UpdateSpaceDto } from './dto/update-space.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class SpaceService {
  constructor(
    private prisma: PrismaService,
  ) { }


  // Create Space
  async create(createSpaceDto: CreateSpaceDto) {
    try {
      const { name, type, capacity, pricePerHour, ownerId } = createSpaceDto
      const space = await this.prisma.space.create({
        data: {
          name,
          type,
          capacity,
          pricePerHour,
          ownerId: Number(ownerId)
        }
      })
      return {
        success: true,
        message: "Ruangan berhasil ditambahkan",
        data: space
      }
    } catch(error){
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

  async findAll() {
    try {
      const spaces = await this.prisma.space.findMany({
        include: {
          owner: {
            select: {
              id: true,
              name: true,
              email: true,
            }
          }
        }
      });
      return {
        success: true,
        data: spaces
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const space = await this.prisma.space.findUnique({
        where: { id },
        include: {
          owner: {
            select: {
              id: true,
              name: true,
              email: true,
            }
          },
          timeSlots: true
        }
      });
      
      if (!space) {
        return {
          success: false,
          message: 'Ruangan tidak ditemukan'
        }
      }

      return {
        success: true,
        data: space
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async update(id: number, updateSpaceDto: UpdateSpaceDto) {
    try {
      const space = await this.prisma.space.update({
        where: { id },
        data: updateSpaceDto
      });
      return {
        success: true,
        message: "Ruangan berhasil diperbarui",
        data: space
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.space.delete({
        where: { id }
      });
      return {
        success: true,
        message: "Ruangan berhasil dihapus"
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async findByOwner(ownerId: number) {
    try {
      const spaces = await this.prisma.space.findMany({
        where: { ownerId },
        include: {
          timeSlots: true
        }
      });
      return {
        success: true,
        data: spaces
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
