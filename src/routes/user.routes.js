"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Protect all user routes (Admin only)
router.use(auth_1.authenticate);
router.use((0, auth_1.authorize)(['SUPER_ADMIN', 'ADMIN']));
router.get('/', user_controller_1.getAllUsers);
router.get('/:id', user_controller_1.getUserById);
router.patch('/:id/role', user_controller_1.updateUserRole);
router.patch('/:id/status', user_controller_1.toggleUserStatus);
exports.default = router;
//# sourceMappingURL=user.routes.js.map