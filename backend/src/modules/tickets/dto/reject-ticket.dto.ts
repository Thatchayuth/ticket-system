import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class RejectTicketDto {
  @IsString()
  @IsNotEmpty({ message: 'Rejection reason is required' })
  @MaxLength(2000, { message: 'Reason must not exceed 2000 characters' })
  reason: string;
}
