import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength, IsIn, IsBoolean, Matches, MaxLength, IsInt } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'Display name is required' })
  @MinLength(2, { message: 'Display name must be at least 2 characters' })
  @MaxLength(100, { message: 'Display name must not exceed 100 characters' })
  displayName: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsOptional()
  @MaxLength(255, { message: 'Email must not exceed 255 characters' })
  email?: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @MaxLength(50, { message: 'Password must not exceed 50 characters' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
    { message: 'Password must contain at least 1 uppercase, 1 lowercase, 1 number and 1 special character' }
  )
  @IsOptional()
  password?: string;

  @IsString()
  @IsIn(['admin', 'manager', 'technician', 'user'], { message: 'Role must be admin, manager, technician, or user' })
  role: string;

  @IsInt()
  @IsOptional()
  departmentId?: number;

  @IsString()
  @IsOptional()
  @MaxLength(100, { message: 'LINE User ID must not exceed 100 characters' })
  lineUserId?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
