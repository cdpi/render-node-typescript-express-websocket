
import { Server } from 'socket.io';
import { type Exchange } from '../lib/socket.js';




type Name = {name: string};

interface Protocol
	{
	dsd: Exchange<Name, {code: string}>;
	}


const webSocketServer = new Server<Protocol, Protocol, {}, {}>();
