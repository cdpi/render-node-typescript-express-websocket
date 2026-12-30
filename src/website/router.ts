
import express, { type Request, type Response, type NextFunction } from 'express';

const router = express.Router();

const timeLog = (request: Request, response: Response, next: NextFunction) =>
	{
	console.log('Time: ', Date.now());
	next();
	};

router.use(timeLog);

router.get('/', (request: Request, response: Response) =>
	{
	response.send('Router');
	});

router.get('/about', (request: Request, response: Response) =>
	{
	response.send('About Router');
	});

export default router;
