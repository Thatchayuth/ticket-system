import { IsNotEmpty, IsOptional, IsString, IsBoolean, IsInt } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty({ message: 'Category name is required' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Color is required' })
  color: string;

  @IsString()
  @IsNotEmpty({ message: 'Icon is required' })
  icon: string;

  @IsInt()
  @IsOptional()
  workflowTypeId?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
