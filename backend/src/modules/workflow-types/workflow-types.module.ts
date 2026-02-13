import { Module } from '@nestjs/common';
import { WorkflowTypesController } from './workflow-types.controller';
import { WorkflowTypesService } from './workflow-types.service';

@Module({
  controllers: [WorkflowTypesController],
  providers: [WorkflowTypesService],
  exports: [WorkflowTypesService],
})
export class WorkflowTypesModule {}
