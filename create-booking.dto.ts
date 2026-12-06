import {
  IsUUID,
  IsDateString,
  IsOptional,
  IsString,
  IsNotEmpty,
} from 'class-validator';

export class CreateBookingDto {

  @IsUUID()
  spaceId: string;

  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  purpose?: string;

}