import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateBookingDto } from './create-booking.dto';

import { Prisma } from '@prisma/client';

type BookingStatus = NonNullable<
  Awaited<ReturnType<PrismaService['booking']['findUnique']>>
>['status'];

@Injectable()
export class BookingsService {

  constructor(
    private prisma: PrismaService,
  ) {}

  // CREATE BOOKING

  async create(
    userId: string,
    dto: CreateBookingDto,
  ) {

    const startTime = new Date(dto.startTime);

    const endTime = new Date(dto.endTime);

    if (
      isNaN(startTime.getTime()) ||
      isNaN(endTime.getTime()) ||
      startTime >= endTime
    ) {
      throw new BadRequestException(
        'Invalid booking time range',
      );
    }

    if (startTime <= new Date()) {
      throw new BadRequestException(
        'Booking must be scheduled for a future time',
      );
    }

    // CHECK SPACE AVAILABILITY

    const space = await this.prisma.space.findUnique({

      where: {
        id: dto.spaceId,
      },

    });

    if (!space) {
      throw new NotFoundException(
        'Library space not found',
      );
    }

    if (!space.isAvailable) {
      throw new ConflictException(
        'This library space is unavailable',
      );
    }

    // SERVER-SIDE CONFLICT CHECK

    const conflict = await this.prisma.booking.findFirst({

      where: {

        spaceId: dto.spaceId,

        status: {
          in: [
            'PENDING',
            'CONFIRMED',
          ],
        },

        startTime: {
          lt: endTime,
        },

        endTime: {
          gt: startTime,
        },

      },

    });

    if (conflict) {

      throw new ConflictException(
        'This space is already booked during the selected period',
      );

    }

    // CREATE BOOKING

    return this.prisma.booking.create({

      data: {

        userId,

        spaceId: dto.spaceId,

        startTime,

        endTime,

        purpose: dto.purpose,

        status: 'PENDING',

      },

      include: {
        user: true,
        space: true,
      },

    });

  }

  // VIEW ALL BOOKINGS (ADMIN)

  async findAll() {

    return this.prisma.booking.findMany({

      include: {
        user: true,
        space: true,
      },

      orderBy: {
        createdAt: 'desc',
      },

    });

  }

  // VIEW PERSONAL BOOKINGS

  async findMyBookings(userId: string) {

    return this.prisma.booking.findMany({

      where: {
        userId,
      },

      include: {
        space: true,
      },

      orderBy: {
        startTime: 'desc',
      },

    });

  }

  // VIEW SINGLE BOOKING

  async findOne(id: string) {

    const booking = await this.prisma.booking.findUnique({

      where: {
        id,
      },

      include: {
        user: true,
        space: true,
      },

    });

    if (!booking) {
      throw new NotFoundException(
        'Booking not found',
      );
    }

    return booking;

  }

  // UPDATE BOOKING STATUS

  async updateStatus(
    id: string,
    status: BookingStatus,
  ) {

    await this.findOne(id);

    return this.prisma.booking.update({

      where: {
        id,
      },

      data: {
        status,
      },

    });

  }

}