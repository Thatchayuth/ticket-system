import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateWorkflowTypeDto } from './dto/create-workflow-type.dto';
import { UpdateWorkflowTypeDto } from './dto/update-workflow-type.dto';

@Injectable()
export class WorkflowTypesService {
  constructor(private prisma: PrismaService) {}

  async findAll(includeInactive = false) {
    const where = includeInactive ? {} : { isActive: true };

    return this.prisma.workflowType.findMany({
      where,
      include: {
        _count: {
          select: { categories: true, tickets: true },
        },
      },
      orderBy: { code: 'asc' },
    });
  }

  async findOne(id: number) {
    const wfType = await this.prisma.workflowType.findUnique({
      where: { id },
      include: {
        _count: {
          select: { categories: true, tickets: true },
        },
      },
    });

    if (!wfType) {
      throw new NotFoundException(`WorkflowType with ID ${id} not found`);
    }

    return wfType;
  }

  async findByCode(code: string) {
    return this.prisma.workflowType.findUnique({
      where: { code },
    });
  }

  async create(dto: CreateWorkflowTypeDto) {
    const existing = await this.prisma.workflowType.findUnique({
      where: { code: dto.code },
    });
    if (existing) {
      throw new ConflictException(`WorkflowType code '${dto.code}' already exists`);
    }

    return this.prisma.workflowType.create({
      data: dto,
    });
  }

  async update(id: number, dto: UpdateWorkflowTypeDto) {
    await this.findOne(id);

    if (dto.code) {
      const existing = await this.prisma.workflowType.findUnique({
        where: { code: dto.code },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(`WorkflowType code '${dto.code}' already exists`);
      }
    }

    return this.prisma.workflowType.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.workflowType.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
