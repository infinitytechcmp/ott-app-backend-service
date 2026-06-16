import { Router } from 'express';
import { getAllSeries, createSeries, createSeason, createEpisode } from '../controllers/series.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getAllSeries);

// Protected Admin Routes
router.use(authenticate);
router.use(authorize(['SUPER_ADMIN', 'ADMIN', 'CONTENT_MANAGER']));

router.post('/', createSeries);
router.post('/:seriesId/seasons', createSeason);
router.post('/seasons/:seasonId/episodes', createEpisode);

export default router;
