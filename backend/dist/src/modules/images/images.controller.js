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
exports.ImagesController = void 0;
const common_1 = require("@nestjs/common");
const public_decorator_1 = require("../auth/decorators/public.decorator");
const path_1 = require("path");
const fs_1 = require("fs");
let ImagesController = class ImagesController {
    async getTicketImage(ticketId, filename, res) {
        const imagePath = (0, path_1.join)(process.cwd(), 'public', 'uploads', 'tickets', ticketId, filename);
        if (!(0, fs_1.existsSync)(imagePath)) {
            throw new common_1.NotFoundException('Image not found');
        }
        const ext = filename.split('.').pop()?.toLowerCase();
        const contentTypes = {
            jpg: 'image/jpeg',
            jpeg: 'image/jpeg',
            png: 'image/png',
            gif: 'image/gif',
            webp: 'image/webp',
        };
        const contentType = contentTypes[ext || 'jpg'] || 'image/jpeg';
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
        res.setHeader('Content-Type', contentType);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        const stream = (0, fs_1.createReadStream)(imagePath);
        stream.pipe(res);
    }
};
exports.ImagesController = ImagesController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, common_1.Get)('tickets/:ticketId/:filename'),
    __param(0, (0, common_1.Param)('ticketId')),
    __param(1, (0, common_1.Param)('filename')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ImagesController.prototype, "getTicketImage", null);
exports.ImagesController = ImagesController = __decorate([
    (0, common_1.Controller)('images')
], ImagesController);
//# sourceMappingURL=images.controller.js.map