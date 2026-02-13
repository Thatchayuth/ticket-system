import { IsOptional, IsString, MaxLength } from 'class-validator';

export class ApproveTicketDto {
  @IsString()
  @IsOptional()
  @MaxLength(1000)
  note?: string;
}
