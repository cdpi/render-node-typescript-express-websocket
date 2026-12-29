
import { join, resolve } from 'node:path';
import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();

app.use(express.json());

/*
app.use(express.static(path.join(__dirname, 'public'), {
	maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0,
}));
*/
app.use(express.static(join(resolve('.'), 'public')));

app.get('/health.json', (request: Request, response: Response) => response.json({ ok: true }));

export
	{
	app
	};
