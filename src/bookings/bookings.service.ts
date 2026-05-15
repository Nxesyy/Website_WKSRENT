import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(createBookingDto: CreateBookingDto, userId: number) {
    const { spaceId, bookingDate, startTime, endTime } = createBookingDto;

    // 1. Get Space to check price, existence, and operational hours
    const space = await this.prisma.space.findUnique({
      where: { id: spaceId },
    });

    if (!space) throw new NotFoundException('Ruangan tidak ditemukan');
    if (!space.isActive) throw new BadRequestException('Ruangan sedang tidak aktif');

    // 2. Validate Time (startTime < endTime)
    if (startTime >= endTime) {
      throw new BadRequestException('Waktu mulai harus sebelum waktu selesai');
    }

    // 3. Check Operational Hours
    if (startTime < space.openTime || endTime > space.closeTime) {
      throw new BadRequestException(
        `Ruangan hanya tersedia antara jam ${space.openTime} - ${space.closeTime}`
      );
    }

    // 4. Check for Overlapping Bookings
    const overlappingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId,
        bookingDate: new Date(bookingDate),
        status: { in: ['WAITING_PAYMENT', 'PAID', 'ONGOING'] },
        OR: [
          {
            AND: [
              { startTime: { lte: startTime } },
              { endTime: { gt: startTime } },
            ],
          },
          {
            AND: [
              { startTime: { lt: endTime } },
              { endTime: { gte: endTime } },
            ],
          },
          {
            AND: [
              { startTime: { gte: startTime } },
              { endTime: { lte: endTime } },
            ],
          },
        ],
      },
    });

    if (overlappingBooking) {
      throw new ConflictException('Jadwal tersebut sudah di-booking orang lain');
    }

    // 5. Calculate Total Price
    const startParts = startTime.split(':').map(Number);
    const endParts = endTime.split(':').map(Number);
    const durationInHours = (endParts[0] + endParts[1] / 60) - (startParts[0] + startParts[1] / 60);
    
    const totalPrice = Math.ceil(durationInHours * space.pricePerHour);

    // 6. Create Booking
    return this.prisma.booking.create({
      data: {
        userId,
        spaceId,
        bookingDate: new Date(bookingDate),
        startTime,
        endTime,
        totalPrice,
        status: 'WAITING_PAYMENT',
      },
      include: {
        space: { select: { name: true, location: true } },
      },
    });
  }

  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: { select: { name: true, email: true } },
        space: { select: { name: true, location: true } },
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findMyBookings(userId: number) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { space: true, payment: true },
      orderBy: { bookingDate: 'desc' },
    });
  }

  async updateStatus(id: number, status: any) {
    return this.prisma.booking.update({
      where: { id },
      data: { status },
      include: { user: { select: { email: true } } },
    });
  }
}
