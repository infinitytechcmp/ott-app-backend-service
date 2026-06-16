import { Router } from 'express';
import { 
  getMovies, getMovieBySlug, createMovie,
  getSeries, createSeries,
  getGenres, createGenre
} from '../controllers/content.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// Public Routes
router.get('/movies', getMovies);
router.get('/movies/:slug', getMovieBySlug);
router.get('/series', getSeries);
router.get('/genres', getGenres);

// Admin Routes
router.post('/movies', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), createMovie);
router.post('/series', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), createSeries);
router.post('/genres', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), createGenre);

export default router;
