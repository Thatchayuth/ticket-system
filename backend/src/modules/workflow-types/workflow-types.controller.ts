import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { WorkflowTypesService } from './workflow-types.service';
import { CreateWorkflowTypeDto } from './dto/create-workflow-type.dto';
import { UpdateWorkflowTypeDto } from './dto/update-workflow-type.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@Controller('workflow-types')
export class WorkflowTypesController {
  constructor(private readonly workflowTypesService: WorkflowTypesService) {}

  @Get()
  async findAll(@Query('includeInactive') includeInactive?: boolean) {
    const types = await this.workflowTypesService.findAll(includeInactive);
    return {
      success: true,
      data: types,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const type = await this.workflowTypesService.findOne(id);
    return {
      success: true,
      data: type,
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async create(@Body() dto: CreateWorkflowTypeDto) {
    const type = await this.workflowTypesService.create(dto);
    return {
      success: true,
      data: type,
      message: 'WorkflowType created successfully',
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWorkflowTypeDto,
  ) {
    const type = await this.workflowTypesService.update(id, dto);
    return {
      success: true,
      data: type,
      message: 'WorkflowType updated successfully',
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.workflowTypesService.remove(id);
    return {
      success: true,
      message: 'WorkflowType deleted successfully',
    };
  }
}
