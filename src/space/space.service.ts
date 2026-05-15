import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSpaceDto } from './dto/create-space.dto';
import { UpdateSpaceDto } from './dto/update-space.dto';

@Injectable()
export class SpaceService {
  constructor(private prisma: PrismaService) {}

  async create(createSpaceDto: CreateSpaceDto, ownerId: number) {
    return this.prisma.space.create({
      data: {
        ...createSpaceDto,
        ownerId,
      },
    });
  }

  async findAll(query: { 
    page?: any; 
    limit?: any; 
    search?: string; 
    type?: string; 
    minPrice?: any; 
    maxPrice?: any;
  }) {
    // Pastikan page dan limit adalah angka dan minimal bernilai 1
    const page = Math.max(1, parseInt(query.page) || 1);
    const limit = Math.max(1, parseInt(query.limit) || 10);
    const skip = (page - 1) * limit;

    const { search, type, minPrice, maxPrice } = query;

    const where = {
      isActive: true,
      ...(search && { name: { contains: search } }),
      ...(type && { type }),
      ...((minPrice || maxPrice) && {
        pricePerHour: {
          ...(minPrice && { gte: +minPrice }),
          ...(maxPrice && { lte: +maxPrice }),
        },
      }),
    };

    const [data, total] = await Promise.all([
      this.prisma.space.findMany({
        where,
        skip: +skip,
        take: +limit,
        orderBy: { createdAt: 'desc' },
        include: { owner: { select: { name: true } } },
      }),
      this.prisma.space.count({ where }),
    ]);

    return {
      success: true,
      data,
      meta: {
        total,
        page: +page,
        lastPage: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const space = await this.prisma.space.findUnique({
      where: { id },
      include: { owner: { select: { id: true, name: true, email: true } } },
    });
    if (!space) throw new NotFoundException('Space tidak ditemukan');
    return {
      success: true,
      data: space
    };
  }

  async update(id: number, updateSpaceDto: UpdateSpaceDto, ownerId: number) {
    const res = await this.findOne(id);
    const space = res.data;
    if (space.ownerId !== ownerId) throw new ForbiddenException('Anda bukan pemilik ruangan ini');

    const updated = await this.prisma.space.update({
      where: { id },
      data: updateSpaceDto,
    });

    return {
      success: true,
      message: 'Ruangan berhasil diperbarui',
      data: updated
    };
  }

  async remove(id: number, ownerId: number) {
    const res = await this.findOne(id);
    const space = res.data;
    if (space.ownerId !== ownerId) throw new ForbiddenException('Anda bukan pemilik ruangan ini');

    await this.prisma.space.update({
      where: { id },
      data: { isActive: false },
    });

    return {
      success: true,
      message: 'Ruangan berhasil dinonaktifkan'
    };
  }

  async findByOwner(ownerId: number) {
    const spaces = await this.prisma.space.findMany({
      where: { ownerId, isActive: true },
    });
    return {
      success: true,
      data: spaces
    };
  }
}
