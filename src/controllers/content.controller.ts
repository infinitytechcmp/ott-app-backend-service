import { Request, Response } from 'express';
import prisma from '../config/db';

// --- Movies ---

export const getMovies = async (req: Request, res: Response) => {
  try {
    const movies = await prisma.movie.findMany({
      where: { status: 'PUBLISHED' },
      include: {
        genres: { include: { genre: true } },
      },
    });
    return res.status(200).json(movies);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getMovieBySlug = async (req: Request, res: Response) => {
  try {
    const movie = await prisma.movie.findUnique({
      where: { slug: req.params.slug as string },
      include: {
        genres: { include: { genre: true } },
        casts: { include: { actor: true } },
      },
    });
    if (!movie) return res.status(404).json({ message: 'Movie not found' });
    return res.status(200).json(movie);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createMovie = async (req: Request, res: Response) => {
  try {
    const { title, slug, description, streamingType, streamingUrl, status } = req.body;
    
    const movie = await prisma.movie.create({
      data: {
        title,
        slug,
        description,
        streamingType,
        streamingUrl,
        status,
      },
    });
    
    return res.status(201).json(movie);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// --- Series ---

export const getSeries = async (req: Request, res: Response) => {
  try {
    const series = await prisma.series.findMany({
      where: { status: 'PUBLISHED' },
    });
    return res.status(200).json(series);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createSeries = async (req: Request, res: Response) => {
  try {
    const { title, slug, description, status } = req.body;
    const series = await prisma.series.create({
      data: { title, slug, description, status },
    });
    return res.status(201).json(series);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// --- Genres ---

export const getGenres = async (req: Request, res: Response) => {
  try {
    const genres = await prisma.genre.findMany();
    return res.status(200).json(genres);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createGenre = async (req: Request, res: Response) => {
  try {
    const { name, slug } = req.body;
    const genre = await prisma.genre.create({
      data: { name, slug },
    });
    return res.status(201).json(genre);
  } catch (error) {
    return res.status(500).json({ message: 'Internal server error' });
  }
};
