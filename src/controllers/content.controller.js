"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGenre = exports.getGenres = exports.createSeries = exports.getSeries = exports.createMovie = exports.getMovieBySlug = exports.getMovies = void 0;
const db_1 = __importDefault(require("../config/db"));
// --- Movies ---
const getMovies = async (req, res) => {
    try {
        const movies = await db_1.default.movie.findMany({
            where: { status: 'PUBLISHED' },
            include: {
                genres: { include: { genre: true } },
            },
        });
        return res.status(200).json(movies);
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getMovies = getMovies;
const getMovieBySlug = async (req, res) => {
    try {
        const movie = await db_1.default.movie.findUnique({
            where: { slug: req.params.slug },
            include: {
                genres: { include: { genre: true } },
                casts: { include: { actor: true } },
            },
        });
        if (!movie)
            return res.status(404).json({ message: 'Movie not found' });
        return res.status(200).json(movie);
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getMovieBySlug = getMovieBySlug;
const createMovie = async (req, res) => {
    try {
        const { title, slug, description, streamingType, streamingUrl, status } = req.body;
        const movie = await db_1.default.movie.create({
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
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.createMovie = createMovie;
// --- Series ---
const getSeries = async (req, res) => {
    try {
        const series = await db_1.default.series.findMany({
            where: { status: 'PUBLISHED' },
        });
        return res.status(200).json(series);
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getSeries = getSeries;
const createSeries = async (req, res) => {
    try {
        const { title, slug, description, status } = req.body;
        const series = await db_1.default.series.create({
            data: { title, slug, description, status },
        });
        return res.status(201).json(series);
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.createSeries = createSeries;
// --- Genres ---
const getGenres = async (req, res) => {
    try {
        const genres = await db_1.default.genre.findMany();
        return res.status(200).json(genres);
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.getGenres = getGenres;
const createGenre = async (req, res) => {
    try {
        const { name, slug } = req.body;
        const genre = await db_1.default.genre.create({
            data: { name, slug },
        });
        return res.status(201).json(genre);
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.createGenre = createGenre;
//# sourceMappingURL=content.controller.js.map