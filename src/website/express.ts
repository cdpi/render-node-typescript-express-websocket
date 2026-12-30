
import { join, resolve } from 'node:path';
import express, { type Express, type Request, type Response } from 'express';
import router from './router.js';

function createWebSite(): Express
	{
	const website: Express = express();

	const cache =
		{
		maxAge: (process.env.NODE_ENV === 'production') ? '1h' : 0
		};

	website.use(express.static(join(resolve('.'), 'public'), cache));

	website.use(express.json());

	website.use('/abc', router);
	website.use('/xyz', router);

	website.get('/health.json', (request: Request, response: Response) => response.json({ ok: true }));

	return website;
	}

export
	{
	createWebSite
	};
