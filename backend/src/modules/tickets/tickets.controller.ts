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
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { QueryTicketDto } from './dto/query-ticket.dto';
import { ChangeWorkflowDto } from './dto/change-workflow.dto';
import { ApproveTicketDto } from './dto/approve-ticket.dto';
import { RejectTicketDto } from './dto/reject-ticket.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators';

@Controller('tickets')
@UseGuards(JwtAuthGuard)
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  async findAll(@Query() query: QueryTicketDto) {
    const result = await this.ticketsService.findAll(query);
    return {
      success: true,
      data: result.tickets,
      pagination: result.pagination,
    };
  }

  @Get('stats')
  async getStats() {
    const stats = await this.ticketsService.getStats();
    return {
      success: true,
      data: stats,
    };
  }

  @Get('pending-approvals')
  async findPendingApprovals(@Query('departmentId') departmentId?: string) {
    const tickets = await this.ticketsService.findPendingApprovals(
      departmentId ? parseInt(departmentId, 10) : undefined,
    );
    return {
      success: true,
      data: tickets,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const ticket = await this.ticketsService.findOne(id);
    return {
      success: true,
      data: ticket,
    };
  }

  @Get('no/:ticketNo')
  async findByTicketNo(@Param('ticketNo') ticketNo: string) {
    const ticket = await this.ticketsService.findByTicketNo(ticketNo);
    return {
      success: true,
      data: ticket,
    };
  }

  @Post()
  async create(@Body() createTicketDto: CreateTicketDto) {
    const ticket = await this.ticketsService.create(createTicketDto);
    return {
      success: true,
      data: ticket,
      message: 'Ticket created successfully',
    };
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTicketDto: UpdateTicketDto,
    @CurrentUser('id') userId: number,
  ) {
    const ticket = await this.ticketsService.update(id, updateTicketDto, userId);
    return {
      success: true,
      data: ticket,
      message: 'Ticket updated successfully',
    };
  }

  @Patch(':id/assign')
  async assign(
    @Param('id', ParseIntPipe) id: number,
    @Body() assignTicketDto: AssignTicketDto,
    @CurrentUser('id') userId: number,
  ) {
    const ticket = await this.ticketsService.assign(id, assignTicketDto, userId);
    return {
      success: true,
      data: ticket,
      message: 'Ticket assigned successfully',
    };
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateStatusDto: UpdateStatusDto,
    @CurrentUser('id') userId: number,
  ) {
    const ticket = await this.ticketsService.updateStatus(id, updateStatusDto, userId);
    return {
      success: true,
      data: ticket,
      message: 'Ticket status updated successfully',
    };
  }

  @Delete(':id')
  async cancel(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') userId: number,
    @Body('note') note?: string,
  ) {
    const ticket = await this.ticketsService.cancel(id, userId, note);
    return {
      success: true,
      data: ticket,
      message: 'Ticket cancelled successfully',
    };
  }

  @Get(':id/logs')
  async getLogs(@Param('id', ParseIntPipe) id: number) {
    const logs = await this.ticketsService.getLogs(id);
    return {
      success: true,
      data: logs,
    };
  }

  // ======================== WO/WR Workflow Endpoints ========================

  @Patch(':id/approve')
  @UseGuards(RolesGuard)
  @Roles('manager', 'admin')
  async approveTicket(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ApproveTicketDto,
    @CurrentUser('id') userId: number,
  ) {
    const ticket = await this.ticketsService.approveTicket(id, userId, dto.note);
    return {
      success: true,
      data: ticket,
      message: 'Ticket approved successfully',
    };
  }

  @Patch(':id/reject')
  @UseGuards(RolesGuard)
  @Roles('manager', 'admin')
  async rejectTicket(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: RejectTicketDto,
    @CurrentUser('id') userId: number,
  ) {
    const ticket = await this.ticketsService.rejectTicket(id, userId, dto.reason);
    return {
      success: true,
      data: ticket,
      message: 'Ticket rejected',
    };
  }

  @Patch(':id/workflow')
  @UseGuards(RolesGuard)
  @Roles('admin')
  async changeWorkflow(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ChangeWorkflowDto,
    @CurrentUser('id') userId: number,
  ) {
    const ticket = await this.ticketsService.changeWorkflow(id, dto, userId);
    return {
      success: true,
      data: ticket,
      message: `Workflow changed to ${dto.workflowCode}`,
    };
  }
}
