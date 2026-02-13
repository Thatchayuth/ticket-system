import { IsNotEmpty, IsOptional, IsString, IsBoolean, MaxLength } from 'class-validator';

export class CreateDepartmentDto {
  @IsString()
  @IsNotEmpty({ message: 'Department code is required' })
  @MaxLength(20, { message: 'Code must not exceed 20 characters' })
  code: string;

  @IsString()
  @IsNotEmpty({ message: 'Department name is required' })
  @MaxLength(100, { message: 'Name must not exceed 100 characters' })
  name: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
