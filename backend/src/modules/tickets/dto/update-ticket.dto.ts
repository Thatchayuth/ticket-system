import { IsOptional, IsString, IsNumber, IsIn } from 'class-validator';

export class UpdateTicketDto {
  @IsString()
  @IsOptional()
  subject?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  categoryId?: number;

  @IsString()
  @IsOptional()
  @IsIn(['low', 'medium', 'high', 'urgent'], { message: 'Priority must be low, medium, high, or urgent' })
  priority?: string;
}
