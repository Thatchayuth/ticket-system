import { IsOptional, IsString, IsNumber, IsIn, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class QueryTicketDto {
  @IsString()
  @IsOptional()
  @IsIn(['new', 'pending_approval', 'approved', 'in_progress', 'done', 'cancel'])
  status?: string;

  @IsString()
  @IsOptional()
  @IsIn(['WO', 'WR'])
  workflowCode?: string;

  @IsString()
  @IsOptional()
  @IsIn(['pending', 'approved', 'rejected'])
  approvalStatus?: string;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  categoryId?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  assignedTo?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  departmentId?: number;

  @IsString()
  @IsOptional()
  @IsIn(['low', 'medium', 'high', 'urgent'])
  priority?: string;

  @IsString()
  @IsOptional()
  search?: string;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  @Min(1)
  page?: number = 1;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  @Min(1)
  limit?: number = 20;
}
