import { Module } from '@nestjs/common';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module';
import { BookingsModule } from './bookings/bookings.module.ts';
import { PrismaModule } from './prisma/prisma.module.ts';
import { AuthModule } from './auth/auth.module.ts';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres.module';

@Module({

  imports: [

    PrismaModule,

    AuthModule,

    BooksModule,

    GenresModule,

    BorrowRequestsModule,

    BookingsModule,

  ],

})

export class AppModule {}