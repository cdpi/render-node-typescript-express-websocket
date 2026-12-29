import { join, resolve } from 'node:path';
import express from 'express';
const port = Number(process.env.PORT || 3000);
const app = express();
app.use(express.json());
app.use(express.static(join(resolve('.'), 'public')));
/*
app.get('/', (request: Request, response: Response) =>
    {
    response.send('render-node-typescript-express-websocket');
    });
*/
app.get('/health.json', (request, response) => response.json({ ok: true }));
app.listen(port);
