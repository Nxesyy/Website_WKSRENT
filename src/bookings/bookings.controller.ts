import { Controller, Get, Post, Body, Patch, Param, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('bookings')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  @Roles('USER', 'ROOT')
  create(@Body() createBookingDto: CreateBookingDto, @Req() req: any) {
    return this.bookingsService.create(createBookingDto, req.user.id);
  }

  @Get('my')
  @Roles('USER', 'ROOT')
  findMyBookings(@Req() req: any) {
    return this.bookingsService.findMyBookings(req.user.id);
  }

  @Get('all')
  @Roles('ADMIN', 'ROOT')
  findAll() {
    return this.bookingsService.findAll();
  }

  @Patch(':id/status')
  @Roles('ADMIN', 'ROOT')
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: string) {
    return this.bookingsService.updateStatus(id, status);
  }
}
