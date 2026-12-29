
import express, { type Express, type Request, type Response } from 'express';

const port = Number(process.env.PORT || 3000);

const app: Express = express();

app.use(express.json());

app.get('/', (request: Request, response: Response) =>
	{
	response.send('render-node-typescript-express-websocket');
	});

app.get('/health.json', (request: Request, response: Response) => response.json({ ok: true }));

/*
app.listen(port, () =>
	{
	console.log(`Serveur démarré sur http://localhost:${port}`);
	});
*/

app.listen(port);
