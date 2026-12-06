import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from 'nestjs/common';

import { PrismaService } from './prisma.service';

import { CreateBorrowRequestDto } from './create-borrow-request.dto';

import { UpdateBorrowRequestDto } from './update-borrow-request.dto';

const BorrowStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  BORROWED: 'BORROWED',
  RETURNED: 'RETURNED',
  REJECTED: 'REJECTED',
} as const;

import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {

  private readonly fineRatePerDay = 2;

  constructor(
    private prisma: PrismaService,
  ) {}

  // CREATE BORROW REQUEST FROM READING LIST

  async create(userId: string, dto: CreateBorrowRequestDto) {

    const uniqueBookIds = [...new Set(dto.bookIds)];

    const books = await this.prisma.book.findMany({
      where: {
        id: {
          in: uniqueBookIds,
        },
      },
    });

    if (books.length !== uniqueBookIds.length) {
      throw new NotFoundException('One or more books were not found');
    }

    return this.prisma.$transaction(async (tx: { borrowRequest: { create: (arg0: { data: { userId: string; bookId: string; status: "PENDING"; }; include: { book: boolean; user: boolean; }; }) => any; }; }) => {

      return Promise.all(
        uniqueBookIds.map((bookId) =>
          tx.borrowRequest.create({
            data: {
              userId,
              bookId,
              status: BorrowStatus.PENDING,
            },

            include: {
              book: true,
              user: true,
            },
          }),
        ),
      );

    });

  }

  // GET ALL BORROW REQUESTS (ADMIN)

  async findAll() {

    return this.prisma.borrowRequest.findMany({

      include: {
        user: true,
        book: true,
      },

      orderBy: {
        createdAt: 'desc',
      },

    });

  }

  // GET REQUESTS BELONGING TO A USER

  async findMyRequests(userId: string) {

    return this.prisma.borrowRequest.findMany({

      where: {
        userId,
      },

      include: {
        book: true,
      },

      orderBy: {
        createdAt: 'desc',
      },

    });

  }

  // GET SINGLE REQUEST

  async findOne(id: string) {

    const request = await this.prisma.borrowRequest.findUnique({

      where: {
        id,
      },

      include: {
        user: true,
        book: true,
      },

    });

    if (!request) {
      throw new NotFoundException('Borrow request not found');
    }

    return request;

  }

  // UPDATE STATUS AND CALCULATE FINE

  async update(
    id: string,
    dto: UpdateBorrowRequestDto,
  ) {

    const request = await this.findOne(id);

    const data: any = {
      status: dto.status,
    };

    if (dto.dueDate) {
      data.dueDate = new Date(dto.dueDate);
    }

    // APPROVE REQUEST

    if (dto.status === BorrowStatus.APPROVED) {

      if (request.status !== BorrowStatus.PENDING) {
        throw new BadRequestException(
          'Only pending requests can be approved',
        );
      }

      data.dueDate = dto.dueDate
        ? new Date(dto.dueDate)
        : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    }

    // RETURN BOOK AND CALCULATE FINE

    if (dto.status === BorrowStatus.RETURNED) {

      if (request.status !== BorrowStatus.BORROWED) {
        throw new BadRequestException(
          'Only borrowed books can be returned',
        );
      }

      const dueDate = dto.dueDate
        ? new Date(dto.dueDate)
        : request.dueDate;

      if (!dueDate) {
        throw new BadRequestException(
          'A due date is required before returning a book',
        );
      }

      const returnDate = new Date();

      data.returnDate = returnDate;

      data.dueDate = dueDate;

      data.fineAmount = calculateFine(
        dueDate,
        returnDate,
        this.fineRatePerDay,
      );

    }

    if (
      (dto.status as unknown as string) === BorrowStatus.BORROWED &&
      request.status !== BorrowStatus.APPROVED
    ) {
      throw new BadRequestException(
        'Only approved requests can be marked as borrowed',
      );
    }

    if (
      dto.status === BorrowStatus.REJECTED &&
      request.status !== BorrowStatus.PENDING
    ) {
      throw new BadRequestException(
        'Only pending requests can be rejected',
      );
    }

    return this.prisma.borrowRequest.update({

      where: {
        id,
      },

      data,

      include: {
        user: true,
        book: true,
      },

    });

  }

}