"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DemoAuthModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_module_js_1 = require("../../prisma/prisma.module.js");
const demo_auth_guard_js_1 = require("./demo-auth.guard.js");
const demo_users_controller_js_1 = require("./demo-users.controller.js");
let DemoAuthModule = class DemoAuthModule {
};
exports.DemoAuthModule = DemoAuthModule;
exports.DemoAuthModule = DemoAuthModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_js_1.PrismaModule],
        controllers: [demo_users_controller_js_1.DemoUsersController],
        providers: [demo_auth_guard_js_1.DemoAuthGuard],
        exports: [demo_auth_guard_js_1.DemoAuthGuard],
    })
], DemoAuthModule);
//# sourceMappingURL=demo-auth.module.js.map