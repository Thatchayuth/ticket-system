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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowTypesController = void 0;
const common_1 = require("@nestjs/common");
const workflow_types_service_1 = require("./workflow-types.service");
const create_workflow_type_dto_1 = require("./dto/create-workflow-type.dto");
const update_workflow_type_dto_1 = require("./dto/update-workflow-type.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
let WorkflowTypesController = class WorkflowTypesController {
    constructor(workflowTypesService) {
        this.workflowTypesService = workflowTypesService;
    }
    async findAll(includeInactive) {
        const types = await this.workflowTypesService.findAll(includeInactive);
        return {
            success: true,
            data: types,
        };
    }
    async findOne(id) {
        const type = await this.workflowTypesService.findOne(id);
        return {
            success: true,
            data: type,
        };
    }
    async create(dto) {
        const type = await this.workflowTypesService.create(dto);
        return {
            success: true,
            data: type,
            message: 'WorkflowType created successfully',
        };
    }
    async update(id, dto) {
        const type = await this.workflowTypesService.update(id, dto);
        return {
            success: true,
            data: type,
            message: 'WorkflowType updated successfully',
        };
    }
    async remove(id) {
        await this.workflowTypesService.remove(id);
        return {
            success: true,
            message: 'WorkflowType deleted successfully',
        };
    }
};
exports.WorkflowTypesController = WorkflowTypesController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('includeInactive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Boolean]),
    __metadata("design:returntype", Promise)
], WorkflowTypesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], WorkflowTypesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_workflow_type_dto_1.CreateWorkflowTypeDto]),
    __metadata("design:returntype", Promise)
], WorkflowTypesController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_workflow_type_dto_1.UpdateWorkflowTypeDto]),
    __metadata("design:returntype", Promise)
], WorkflowTypesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], WorkflowTypesController.prototype, "remove", null);
exports.WorkflowTypesController = WorkflowTypesController = __decorate([
    (0, common_1.Controller)('workflow-types'),
    __metadata("design:paramtypes", [workflow_types_service_1.WorkflowTypesService])
], WorkflowTypesController);
//# sourceMappingURL=workflow-types.controller.js.map