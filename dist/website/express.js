import { join, resolve } from 'node:path';
import express from 'express';
function createWebSite() {
    const website = express();
    const cache = {
        maxAge: (process.env.NODE_ENV === 'production') ? '1h' : 0
    };
    website.use(express.static(join(resolve('.'), 'public'), cache));
    website.use(express.json());
    website.get('/health.json', (request, response) => response.json({ ok: true }));
    return website;
}
export { createWebSite };
