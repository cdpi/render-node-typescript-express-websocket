
import { createServer } from 'node:http';
import { createWebSite } from './website/express.js';
import { attachSocketIO } from './socket/server.js';

const website = createWebSite();
const server = createServer(website);
//attachSocketIO(server);

const port = Number(process.env.PORT || 3000);

server.listen(port);

/*
import { createClient } from 'redis'

const client = createClient({ url: process.env.REDIS_URL })
await client.connect()

await client.set('key', 'node redis')
const value = await client.get('key')
console.log(value)
*/
