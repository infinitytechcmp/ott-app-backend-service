"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email('Invalid email format').optional(),
        phone: zod_1.z.string().optional(),
        password: zod_1.z.string().min(6, 'Password must be at least 6 characters long'),
        firstName: zod_1.z.string().optional(),
        lastName: zod_1.z.string().optional()
    }).refine(data => data.email || data.phone, {
        message: "Either email or phone must be provided",
        path: ["email"]
    })
});
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email().optional(),
        phone: zod_1.z.string().optional(),
        password: zod_1.z.string()
    }).refine(data => data.email || data.phone, {
        message: "Either email or phone must be provided",
        path: ["email"]
    })
});
//# sourceMappingURL=auth.validator.js.map