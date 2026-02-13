import { IsNotEmpty, IsOptional, IsNumber, IsString } from 'class-validator';

export class AssignTicketDto {
  @IsNumber()
  @IsNotEmpty({ message: 'Assignee ID is required' })
  assignedTo: number;

  @IsString()
  @IsOptional()
  note?: string;
}
