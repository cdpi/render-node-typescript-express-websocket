import { createServer } from 'node:http';
import { website } from './website.js';
const httpServer = createServer(website);
export { httpServer };
