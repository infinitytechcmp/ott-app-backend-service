"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const content_controller_1 = require("../controllers/content.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Public Routes
router.get('/movies', content_controller_1.getMovies);
router.get('/movies/:slug', content_controller_1.getMovieBySlug);
router.get('/series', content_controller_1.getSeries);
router.get('/genres', content_controller_1.getGenres);
// Admin Routes
router.post('/movies', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN', 'SUPER_ADMIN']), content_controller_1.createMovie);
router.post('/series', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN', 'SUPER_ADMIN']), content_controller_1.createSeries);
router.post('/genres', auth_1.authenticate, (0, auth_1.authorize)(['ADMIN', 'SUPER_ADMIN']), content_controller_1.createGenre);
exports.default = router;
//# sourceMappingURL=content.routes.js.map