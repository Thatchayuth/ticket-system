import { IsNotEmpty, IsOptional, IsString, IsNumber, IsIn, MaxLength, MinLength, IsPositive, IsArray } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateTicketDto {
  @IsString()
  @IsNotEmpty({ message: 'LINE User ID is required' })
  @MaxLength(100, { message: 'LINE User ID must not exceed 100 characters' })
  @Transform(({ value }) => value?.trim())
  lineUserId: string;

  @IsString()
  @IsNotEmpty({ message: 'User name is required' })
  @MinLength(2, { message: 'User name must be at least 2 characters' })
  @MaxLength(255, { message: 'User name must not exceed 255 characters' })
  @Transform(({ value }) => value?.trim())
  userName: string;

  @IsString()
  @IsNotEmpty({ message: 'Subject is required' })
  @MinLength(5, { message: 'Subject must be at least 5 characters' })
  @MaxLength(500, { message: 'Subject must not exceed 500 characters' })
  @Transform(({ value }) => value?.trim())
  subject: string;

  @IsString()
  @IsNotEmpty({ message: 'Description is required' })
  @MinLength(10, { message: 'Description must be at least 10 characters' })
  @MaxLength(4000, { message: 'Description must not exceed 4000 characters' })
  @Transform(({ value }) => value?.trim())
  description: string;

  @IsNumber()
  @IsPositive({ message: 'Category ID must be a positive number' })
  @IsOptional()
  categoryId?: number;

  @IsNumber()
  @IsPositive({ message: 'Department ID must be a positive number' })
  @IsOptional()
  departmentId?: number;

  @IsString()
  @IsOptional()
  @IsIn(['low', 'medium', 'high', 'urgent'], { message: 'Priority must be low, medium, high, or urgent' })
  priority?: string;

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  images?: string[];
}
