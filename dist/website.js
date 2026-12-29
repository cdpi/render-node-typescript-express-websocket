import { join, resolve } from 'node:path';
import express from 'express';
const app = express();
app.use(express.json());
/*
app.use(express.static(path.join(__dirname, 'public'), {
    maxAge: process.env.NODE_ENV === 'production' ? '1h' : 0,
}));
*/
app.use(express.static(join(resolve('.'), 'public')));
app.get('/health.json', (request, response) => response.json({ ok: true }));
export { app };
