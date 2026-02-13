import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { EventsGateway } from '../../gateways/events.gateway';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private eventsGateway: EventsGateway,
  ) {}

  async findAll(role?: string) {
    const where = role ? { role } : {};
    
    return this.prisma.user.findMany({
      where: {
        ...where,
        isActive: true,
      },
      select: {
        id: true,
        displayName: true,
        email: true,
        role: true,
        lineUserId: true,
        departmentId: true,
        department: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: { displayName: 'asc' },
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        displayName: true,
        email: true,
        role: true,
        lineUserId: true,
        departmentId: true,
        department: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findByLineUserId(lineUserId: string) {
    return this.prisma.user.findFirst({
      where: { lineUserId },
    });
  }

  async findTechnicians() {
    return this.prisma.user.findMany({
      where: {
        role: 'technician',
        isActive: true,
      },
      select: {
        id: true,
        displayName: true,
        email: true,
      },
      orderBy: { displayName: 'asc' },
    });
  }

  async create(createUserDto: CreateUserDto) {
    // Check if email already exists
    if (createUserDto.email) {
      const existingUser = await this.findByEmail(createUserDto.email);
      if (existingUser) {
        throw new ConflictException('Email already exists');
      }
    }

    // Hash password if provided
    let hashedPassword: string | undefined;
    if (createUserDto.password) {
      hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    }

    return this.prisma.user.create({
      data: {
        ...createUserDto,
        password: hashedPassword,
      },
      select: {
        id: true,
        displayName: true,
        email: true,
        role: true,
        lineUserId: true,
        departmentId: true,
        department: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    await this.findOne(id); // Check if exists

    // Check email uniqueness if updating email
    if (updateUserDto.email) {
      const existingUser = await this.findByEmail(updateUserDto.email);
      if (existingUser && existingUser.id !== id) {
        throw new ConflictException('Email already exists');
      }
    }

    // Hash new password if provided
    let hashedPassword: string | undefined;
    if (updateUserDto.password) {
      hashedPassword = await bcrypt.hash(updateUserDto.password, 10);
    }

    return this.prisma.user.update({
      where: { id },
      data: {
        ...updateUserDto,
        password: hashedPassword || undefined,
      },
      select: {
        id: true,
        displayName: true,
        email: true,
        role: true,
        lineUserId: true,
        departmentId: true,
        department: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id); // Check if exists

    // Soft delete by setting isActive to false
    return this.prisma.user.update({
      where: { id },
      data: { isActive: false },
    });
  }

  private readonly userEmitSelect = {
    id: true, displayName: true, email: true, role: true,
    lineUserId: true, departmentId: true, department: true,
    isActive: true, createdAt: true,
  };

  async createOrUpdateLineUser(lineUserId: string, displayName: string) {
    // First try to find by lineUserId
    const existingUser = await this.prisma.user.findFirst({
      where: { lineUserId },
    });

    if (existingUser) {
      const updated = await this.prisma.user.update({
        where: { id: existingUser.id },
        data: { displayName },
      });
      // Emit with department relation for frontend
      const emitData = await this.prisma.user.findUnique({
        where: { id: updated.id },
        select: this.userEmitSelect,
      });
      this.eventsGateway.emitUserUpdated(emitData);
      return updated;
    }

    // Generate unique placeholder email to avoid null constraint issues
    const uniqueEmail = `line_${lineUserId}@placeholder.local`;

    try {
      const newUser = await this.prisma.user.create({
        data: {
          lineUserId,
          displayName,
          role: 'user',
          email: uniqueEmail,
        },
      });
      const emitData = await this.prisma.user.findUnique({
        where: { id: newUser.id },
        select: this.userEmitSelect,
      });
      this.eventsGateway.emitUserCreated(emitData);
      return newUser;
    } catch (error: any) {
      // If email already exists (edge case), try with different email
      if (error.code === 'P2002') {
        const newUser = await this.prisma.user.create({
          data: {
            lineUserId,
            displayName,
            role: 'user',
            email: `line_${lineUserId}_${Date.now()}@placeholder.local`,
          },
        });
        const emitData = await this.prisma.user.findUnique({
          where: { id: newUser.id },
          select: this.userEmitSelect,
        });
        this.eventsGateway.emitUserCreated(emitData);
        return newUser;
      }
      throw error;
    }
  }

  // Find all admins with LINE userId for notifications
  async findAdminsWithLineUserId() {
    return this.prisma.user.findMany({
      where: {
        role: 'admin',
        isActive: true,
        lineUserId: { not: null },
      },
      select: {
        id: true,
        displayName: true,
        lineUserId: true,
      },
    });
  }

  // Find managers by department
  async findManagersByDepartment(departmentId: number) {
    return this.prisma.user.findMany({
      where: {
        role: 'manager',
        departmentId,
        isActive: true,
      },
      select: {
        id: true,
        displayName: true,
        email: true,
        lineUserId: true,
        departmentId: true,
      },
    });
  }

  // Find all managers with LINE userId for notifications
  async findManagersWithLineUserId(departmentId?: number) {
    const where: any = {
      role: 'manager',
      isActive: true,
      lineUserId: { not: null },
    };
    if (departmentId) {
      where.departmentId = departmentId;
    }
    return this.prisma.user.findMany({
      where,
      select: {
        id: true,
        displayName: true,
        lineUserId: true,
        departmentId: true,
      },
    });
  }
}
