"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const series_controller_1 = require("../controllers/series.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Public routes
router.get('/', series_controller_1.getAllSeries);
// Protected Admin Routes
router.use(auth_1.authenticate);
router.use((0, auth_1.authorize)(['SUPER_ADMIN', 'ADMIN', 'CONTENT_MANAGER']));
router.post('/', series_controller_1.createSeries);
router.post('/:seriesId/seasons', series_controller_1.createSeason);
router.post('/seasons/:seasonId/episodes', series_controller_1.createEpisode);
exports.default = router;
//# sourceMappingURL=series.routes.js.map