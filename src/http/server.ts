
import { createServer, Server } from 'node:http';
import { website } from './website.js';

const httpServer: Server = createServer(website);

export
	{
	httpServer
	};
