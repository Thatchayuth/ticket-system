import { IsNotEmpty, IsOptional, IsString, IsBoolean, IsIn, MaxLength } from 'class-validator';

export class CreateWorkflowTypeDto {
  @IsString()
  @IsNotEmpty({ message: 'Workflow code is required' })
  @IsIn(['WO', 'WR'], { message: 'Code must be WO or WR' })
  code: string;

  @IsString()
  @IsNotEmpty({ message: 'Workflow name is required' })
  @MaxLength(100, { message: 'Name must not exceed 100 characters' })
  name: string;

  @IsString()
  @IsOptional()
  @MaxLength(500, { message: 'Description must not exceed 500 characters' })
  description?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
