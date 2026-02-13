"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const events_gateway_1 = require("../../gateways/events.gateway");
const bcrypt = require("bcrypt");
let UsersService = class UsersService {
    constructor(prisma, eventsGateway) {
        this.prisma = prisma;
        this.eventsGateway = eventsGateway;
        this.userEmitSelect = {
            id: true, displayName: true, email: true, role: true,
            lineUserId: true, departmentId: true, department: true,
            isActive: true, createdAt: true,
        };
    }
    async findAll(role) {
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
    async findOne(id) {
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
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return user;
    }
    async findByEmail(email) {
        return this.prisma.user.findUnique({
            where: { email },
        });
    }
    async findByLineUserId(lineUserId) {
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
    async create(createUserDto) {
        if (createUserDto.email) {
            const existingUser = await this.findByEmail(createUserDto.email);
            if (existingUser) {
                throw new common_1.ConflictException('Email already exists');
            }
        }
        let hashedPassword;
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
    async update(id, updateUserDto) {
        await this.findOne(id);
        if (updateUserDto.email) {
            const existingUser = await this.findByEmail(updateUserDto.email);
            if (existingUser && existingUser.id !== id) {
                throw new common_1.ConflictException('Email already exists');
            }
        }
        let hashedPassword;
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
    async remove(id) {
        await this.findOne(id);
        return this.prisma.user.update({
            where: { id },
            data: { isActive: false },
        });
    }
    async createOrUpdateLineUser(lineUserId, displayName) {
        const existingUser = await this.prisma.user.findFirst({
            where: { lineUserId },
        });
        if (existingUser) {
            const updated = await this.prisma.user.update({
                where: { id: existingUser.id },
                data: { displayName },
            });
            const emitData = await this.prisma.user.findUnique({
                where: { id: updated.id },
                select: this.userEmitSelect,
            });
            this.eventsGateway.emitUserUpdated(emitData);
            return updated;
        }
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
        }
        catch (error) {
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
    async findManagersByDepartment(departmentId) {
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
    async findManagersWithLineUserId(departmentId) {
        const where = {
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
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        events_gateway_1.EventsGateway])
], UsersService);
//# sourceMappingURL=users.service.js.map