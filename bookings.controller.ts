import {
  Controller,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import { BookingsService } from './bookings.service';

import { CreateBookingDto } from './dto/create-booking.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { RolesGuard } from '../auth/guards/roles.guard';

import { Roles } from '../auth/decorators/roles.decorator';

import { BookingStatus, Role } from '@prisma/client';

import { IsEnum } from 'class-validator';

class UpdateBookingStatusDto {

  @IsEnum(BookingStatus)
  status: BookingStatus;

}

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {

  constructor(
    private readonly service: BookingsService,
  ) {}

  // CREATE BOOKING

  @Post()
  create(
    @Req() req,
    @Body() dto: CreateBookingDto,
  ) {

    return this.service.create(
      req.user.userId,
      dto,
    );

  }

  // VIEW PERSONAL BOOKINGS

  @Get('my-bookings')
  findMyBookings(@Req() req) {

    return this.service.findMyBookings(
      req.user.userId,
    );

  }

  // ADMIN VIEWS ALL BOOKINGS

  @Get()
  @UseGuards(RolesGuard)
  @Roles(Role.LIBRARIAN)
  findAll() {

    return this.service.findAll();

  }

  // ADMIN VIEWS INDIVIDUAL BOOKING

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles(Role.LIBRARIAN)
  findOne(@Param('id') id: string) {

    return this.service.findOne(id);

  }

  // ADMIN UPDATES BOOKING STATUS

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(Role.LIBRARIAN)
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateBookingStatusDto,
  ) {

    return this.service.updateStatus(
      id,
      dto.status,
    );

  }

}