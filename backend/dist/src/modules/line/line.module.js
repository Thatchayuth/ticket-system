"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LineModule = void 0;
const common_1 = require("@nestjs/common");
const line_controller_1 = require("./line.controller");
const line_service_1 = require("./line.service");
const line_flex_message_service_1 = require("./line-flex-message.service");
const line_rich_menu_service_1 = require("./line-rich-menu.service");
const tickets_module_1 = require("../tickets/tickets.module");
const users_module_1 = require("../users/users.module");
const categories_module_1 = require("../categories/categories.module");
const prisma_module_1 = require("../../prisma/prisma.module");
const events_module_1 = require("../../gateways/events.module");
let LineModule = class LineModule {
};
exports.LineModule = LineModule;
exports.LineModule = LineModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, (0, common_1.forwardRef)(() => tickets_module_1.TicketsModule), users_module_1.UsersModule, categories_module_1.CategoriesModule, events_module_1.EventsModule],
        controllers: [line_controller_1.LineController],
        providers: [line_service_1.LineService, line_flex_message_service_1.LineFlexMessageService, line_rich_menu_service_1.LineRichMenuService],
        exports: [line_service_1.LineService],
    })
], LineModule);
//# sourceMappingURL=line.module.js.map