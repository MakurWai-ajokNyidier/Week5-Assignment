import { IsEnum, IsOptional, IsDateString } from 'class-validator';

export enum BorrowStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  RETURNED = 'RETURNED',
}

export class UpdateBorrowRequestDto {

  // @ts-ignore - Suppress decorator signature resolution in TypeScript configurations without legacy decorator support.
  @IsOptional()
  // @ts-ignore
  @IsEnum(BorrowStatus)
  status?: BorrowStatus;

  // @ts-ignore
  @IsOptional()
  // @ts-ignore
  @IsDateString()
  dueDate?: string;

}