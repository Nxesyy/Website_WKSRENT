import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async create(createPaymentDto: CreatePaymentDto) {
    const { bookingId, amount, paymentProof } = createPaymentDto;

    // Verify booking exists
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) throw new NotFoundException('Booking tidak ditemukan');

    return this.prisma.payment.create({
      data: {
        bookingId,
        amount,
        paymentProof,
        status: 'pending',
      },
    });
  }

  async approve(id: number) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      include: { booking: true },
    });

    if (!payment) throw new NotFoundException('Pembayaran tidak ditemukan');

    return this.prisma.$transaction(async (tx) => {
      // 1. Update Payment status
      const updatedPayment = await tx.payment.update({
        where: { id },
        data: { status: 'approved', paidAt: new Date() },
      });

      // 2. Update Booking status
      await tx.booking.update({
        where: { id: payment.bookingId },
        data: { status: 'PAID' },
      });

      return updatedPayment;
    });
  }

  async findAll() {
    return this.prisma.payment.findMany({
      include: {
        booking: {
          include: {
            user: { select: { name: true } },
            space: { select: { name: true } },
          },
        },
      },
      orderBy: { id: 'desc' },
    });
  }
}
