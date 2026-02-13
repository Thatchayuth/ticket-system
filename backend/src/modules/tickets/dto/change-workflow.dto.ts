import { IsNotEmpty, IsString, IsIn } from 'class-validator';

export class ChangeWorkflowDto {
  @IsString()
  @IsNotEmpty({ message: 'Workflow code is required' })
  @IsIn(['WO', 'WR'], { message: 'Workflow code must be WO or WR' })
  workflowCode: string;
}
