"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggleUserStatus = exports.updateUserRole = exports.getUserById = exports.getAllUsers = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const getAllUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                phone: true,
                role: true,
                isActive: true,
                isBanned: true,
                createdAt: true,
                profile: true
            }
        });
        res.json(users);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching users', error });
    }
};
exports.getAllUsers = getAllUsers;
const getUserById = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await prisma.user.findUnique({
            where: { id },
            include: {
                profile: true,
                subscriptions: { include: { plan: true } }
            }
        });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching user', error });
    }
};
exports.getUserById = getUserById;
const updateUserRole = async (req, res) => {
    try {
        const id = req.params.id;
        const { role } = req.body;
        const user = await prisma.user.update({
            where: { id },
            data: { role },
            select: { id: true, email: true, role: true }
        });
        res.json({ message: 'User role updated', user });
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating user role', error });
    }
};
exports.updateUserRole = updateUserRole;
const toggleUserStatus = async (req, res) => {
    try {
        const id = req.params.id;
        const { isBanned } = req.body;
        const user = await prisma.user.update({
            where: { id },
            data: { isBanned },
            select: { id: true, email: true, isBanned: true }
        });
        res.json({ message: `User ${isBanned ? 'banned' : 'unbanned'} successfully`, user });
    }
    catch (error) {
        res.status(500).json({ message: 'Error toggling user status', error });
    }
};
exports.toggleUserStatus = toggleUserStatus;
//# sourceMappingURL=user.controller.js.map