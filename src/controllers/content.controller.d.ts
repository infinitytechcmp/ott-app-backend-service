import { Request, Response } from 'express';
export declare const getMovies: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getMovieBySlug: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const createMovie: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getSeries: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const createSeries: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const getGenres: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const createGenre: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=content.controller.d.ts.map