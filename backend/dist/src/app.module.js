"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const throttler_1 = require("@nestjs/throttler");
const core_1 = require("@nestjs/core");
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const categories_module_1 = require("./modules/categories/categories.module");
const tickets_module_1 = require("./modules/tickets/tickets.module");
const line_module_1 = require("./modules/line/line.module");
const events_gateway_1 = require("./gateways/events.gateway");
const health_module_1 = require("./modules/health/health.module");
const reports_module_1 = require("./modules/reports/reports.module");
const images_module_1 = require("./modules/images/images.module");
const departments_module_1 = require("./modules/departments/departments.module");
const workflow_types_module_1 = require("./modules/workflow-types/workflow-types.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            throttler_1.ThrottlerModule.forRoot([{
                    ttl: 60000,
                    limit: 100,
                }]),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            categories_module_1.CategoriesModule,
            tickets_module_1.TicketsModule,
            line_module_1.LineModule,
            health_module_1.HealthModule,
            reports_module_1.ReportsModule,
            images_module_1.ImagesModule,
            departments_module_1.DepartmentsModule,
            workflow_types_module_1.WorkflowTypesModule,
        ],
        providers: [
            events_gateway_1.EventsGateway,
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
        ],
        exports: [events_gateway_1.EventsGateway],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map