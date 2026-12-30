
import { Server as HTTPServer } from 'node:http';
import { Server as SocketServer } from 'socket.io';

function attachSocketIO(httpServer: HTTPServer): void
	{
	const options =
		{
		cors: {origin: false},
		maxHttpBufferSize: 16 * 1024
		};

	const socketServer = new SocketServer(httpServer, options);

	socketServer.on('connection', (socket) =>
		{
		console.log('A user connected');

		socket.on('chat message', (msg) =>
			{
			console.log('Message received:', msg);
			socketServer.emit('chat message', msg);
			});

		socket.on('disconnect', () =>
			{
			console.log('A user disconnected');
			});
		});
	}

export
	{
	attachSocketIO
	};
