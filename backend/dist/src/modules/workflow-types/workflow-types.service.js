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
exports.WorkflowTypesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let WorkflowTypesService = class WorkflowTypesService {
    constructor(prisma) {
        this.prisma = prisma;
    }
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
    async findOne(id) {
        const wfType = await this.prisma.workflowType.findUnique({
            where: { id },
            include: {
                _count: {
                    select: { categories: true, tickets: true },
                },
            },
        });
        if (!wfType) {
            throw new common_1.NotFoundException(`WorkflowType with ID ${id} not found`);
        }
        return wfType;
    }
    async findByCode(code) {
        return this.prisma.workflowType.findUnique({
            where: { code },
        });
    }
    async create(dto) {
        const existing = await this.prisma.workflowType.findUnique({
            where: { code: dto.code },
        });
        if (existing) {
            throw new common_1.ConflictException(`WorkflowType code '${dto.code}' already exists`);
        }
        return this.prisma.workflowType.create({
            data: dto,
        });
    }
    async update(id, dto) {
        await this.findOne(id);
        if (dto.code) {
            const existing = await this.prisma.workflowType.findUnique({
                where: { code: dto.code },
            });
            if (existing && existing.id !== id) {
                throw new common_1.ConflictException(`WorkflowType code '${dto.code}' already exists`);
            }
        }
        return this.prisma.workflowType.update({
            where: { id },
            data: dto,
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.workflowType.update({
            where: { id },
            data: { isActive: false },
        });
    }
};
exports.WorkflowTypesService = WorkflowTypesService;
exports.WorkflowTypesService = WorkflowTypesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WorkflowTypesService);
//# sourceMappingURL=workflow-types.service.js.map