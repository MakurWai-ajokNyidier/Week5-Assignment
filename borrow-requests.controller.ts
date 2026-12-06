import {
  Controller,
  Bind,
  Post,
  Get,
  Patch,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import { BorrowRequestsService } from './borrow-requests.service';

import { CreateBorrowRequestDto } from './create-borrow-request.dto';

import { UpdateBorrowRequestDto } from './update-borrow-request.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

import { RolesGuard } from '../auth/guards/roles.guard';

import { Roles } from '../auth/decorators/roles.decorator';


@Controller('borrow-requests')
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {

  constructor(
    private readonly service: BorrowRequestsService,
  ) {}

  // PATRON CREATES REQUEST FROM READING LIST

  @Post()
  create(
    @Req() req: any,
    @Body() dto: CreateBorrowRequestDto,
  ) {

    return this.service.create(
      req.user.userId,
      dto,
    );

  }

  // PATRON VIEWS PERSONAL REQUESTS

  @Get('my-requests')
  findMyRequests(@Req() req: any) {

    return this.service.findMyRequests(
      req.user.userId,
    );

  }

  // LIBRARIAN VIEWS ALL REQUESTS

  @Get()
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  findAll() {

    return this.service.findAll();

  }

  // LIBRARIAN VIEWS ONE REQUEST

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  findOne(@Param('id') id: string) {

    return this.service.findOne(id);

  }

  // LIBRARIAN UPDATES REQUEST STATUS

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('LIBRARIAN')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateBorrowRequestDto,
  ) {

    return this.service.update(id, dto);

  }

}