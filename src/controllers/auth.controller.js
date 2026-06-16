"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.login = exports.register = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const db_1 = __importDefault(require("../config/db"));
const jwt_1 = require("../utils/jwt");
const register = async (req, res) => {
    try {
        const { email, phone, password, firstName, lastName } = req.body;
        const existingUser = await db_1.default.user.findFirst({
            where: {
                OR: [
                    ...(email ? [{ email }] : []),
                    ...(phone ? [{ phone }] : []),
                ],
            },
        });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email or phone already exists' });
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        const user = await db_1.default.user.create({
            data: {
                email,
                phone,
                password: hashedPassword,
                profile: {
                    create: {
                        firstName,
                        lastName,
                    },
                },
            },
        });
        const { accessToken, refreshToken } = (0, jwt_1.generateTokens)(user.id, user.role);
        return res.status(201).json({
            message: 'User registered successfully',
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
            },
        });
    }
    catch (error) {
        console.error('Registration error:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, phone, password } = req.body;
        const user = await db_1.default.user.findFirst({
            where: {
                OR: [
                    ...(email ? [{ email }] : []),
                    ...(phone ? [{ phone }] : []),
                ],
            },
        });
        if (!user || !user.password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const isMatch = await bcrypt_1.default.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        if (user.isBanned) {
            return res.status(403).json({ message: 'Your account has been banned' });
        }
        const { accessToken, refreshToken } = (0, jwt_1.generateTokens)(user.id, user.role);
        return res.status(200).json({
            message: 'Logged in successfully',
            accessToken,
            refreshToken,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
            },
        });
    }
    catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.login = login;
const getMe = async (req, res) => {
    try {
        const user = await db_1.default.user.findUnique({
            where: { id: req.user.userId },
            include: { profile: true },
        });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        // Omit password
        const { password, ...userWithoutPassword } = user;
        return res.status(200).json(userWithoutPassword);
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getMe = getMe;
//# sourceMappingURL=auth.controller.js.map