import { IsNotEmpty, IsOptional, IsString, IsIn } from 'class-validator';

export class UpdateStatusDto {
  @IsString()
  @IsNotEmpty({ message: 'Status is required' })
  @IsIn(['new', 'pending_approval', 'approved', 'in_progress', 'done', 'cancel'], { message: 'Status must be new, pending_approval, approved, in_progress, done, or cancel' })
  status: string;

  @IsString()
  @IsOptional()
  note?: string;
}
