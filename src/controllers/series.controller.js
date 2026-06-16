"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEpisode = exports.createSeason = exports.createSeries = exports.getAllSeries = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// Series
const getAllSeries = async (req, res) => {
    try {
        const seriesList = await prisma.series.findMany({
            include: {
                seasons: { include: { episodes: true } }
            }
        });
        res.json(seriesList);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching series', error });
    }
};
exports.getAllSeries = getAllSeries;
const createSeries = async (req, res) => {
    try {
        const { title, slug, description, posterUrl, status } = req.body;
        const series = await prisma.series.create({
            data: { title, slug, description, posterUrl, status }
        });
        res.status(201).json(series);
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating series', error });
    }
};
exports.createSeries = createSeries;
// Seasons
const createSeason = async (req, res) => {
    try {
        const seriesId = req.params.seriesId;
        const { seasonNumber, title, description, posterUrl } = req.body;
        const season = await prisma.season.create({
            data: { seriesId, seasonNumber, title, description, posterUrl }
        });
        res.status(201).json(season);
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating season', error });
    }
};
exports.createSeason = createSeason;
// Episodes
const createEpisode = async (req, res) => {
    try {
        const seasonId = req.params.seasonId;
        const { episodeNumber, title, description, streamingType, streamingUrl, duration } = req.body;
        const episode = await prisma.episode.create({
            data: { seasonId, episodeNumber, title, description, streamingType, streamingUrl, duration }
        });
        res.status(201).json(episode);
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating episode', error });
    }
};
exports.createEpisode = createEpisode;
//# sourceMappingURL=series.controller.js.map