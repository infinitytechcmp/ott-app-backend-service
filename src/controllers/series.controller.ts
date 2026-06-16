import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Series
export const getAllSeries = async (req: Request, res: Response) => {
  try {
    const seriesList = await prisma.series.findMany({
      include: {
        seasons: { include: { episodes: true } }
      }
    });
    res.json(seriesList);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching series', error });
  }
};

export const createSeries = async (req: Request, res: Response) => {
  try {
    const { title, slug, description, posterUrl, status } = req.body;
    const series = await prisma.series.create({
      data: { title, slug, description, posterUrl, status }
    });
    res.status(201).json(series);
  } catch (error) {
    res.status(500).json({ message: 'Error creating series', error });
  }
};

// Seasons
export const createSeason = async (req: Request, res: Response) => {
  try {
    const seriesId = req.params.seriesId as string;
    const { seasonNumber, title, description, posterUrl } = req.body;
    
    const season = await prisma.season.create({
      data: { seriesId, seasonNumber, title, description, posterUrl }
    });
    res.status(201).json(season);
  } catch (error) {
    res.status(500).json({ message: 'Error creating season', error });
  }
};

// Episodes
export const createEpisode = async (req: Request, res: Response) => {
  try {
    const seasonId = req.params.seasonId as string;
    const { episodeNumber, title, description, streamingType, streamingUrl, duration } = req.body;
    
    const episode = await prisma.episode.create({
      data: { seasonId, episodeNumber, title, description, streamingType, streamingUrl, duration }
    });
    res.status(201).json(episode);
  } catch (error) {
    res.status(500).json({ message: 'Error creating episode', error });
  }
};
