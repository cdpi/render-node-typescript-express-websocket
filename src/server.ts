
import { createServer } from 'node:http';
import { join, resolve } from 'node:path';
import express, { type Express, type Request, type Response } from 'express';
import { Server as WebSocketServer, type Socket } from 'socket.io';

const port = Number(process.env.PORT || 3000);

const app: Express = express();

const server = createServer(app);

const io = new WebSocketServer(server, { cors: { origin: false }, maxHttpBufferSize: 16 * 1024 });

app.use(express.json());

/*
app.use(express.static(path.join(__dirname, 'public'), {
	maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0,
}));
*/
app.use(express.static(join(resolve('.'), 'public')));

app.get('/health.json', (request: Request, response: Response) => response.json({ ok: true }));

io.on('connection', (socket: Socket) =>
	{
	
	});

//app.listen(port);
server.listen(port, '0.0.0.0');
