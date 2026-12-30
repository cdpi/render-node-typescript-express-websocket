
import { type Exchange } from '../lib/socket.js';

interface Protocol
	{
	dsd: Exchange<{name: string}, {code: string}>;
	}

export
	{
	Protocol
	};
