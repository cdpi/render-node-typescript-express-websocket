import { join, resolve } from 'node:path';
import express from 'express';
const website = express();
/*
app.use(express.static(path.join(__dirname, 'public'), {
    maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0,
}));
*/
website.use(express.static(join(resolve('.'), 'public')));
website.use(express.json());
website.get('/env.json', (request, response) => response.json({ env: process.env.NODE_ENV || '??' }));
website.get('/health.json', (request, response) => response.json({ ok: true }));
export { website };
