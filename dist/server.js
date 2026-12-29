import express from 'express';
const port = Number(process.env.PORT || 3000);
const app = express();
app.use(express.json());
app.get('/', (request, response) => {
    response.send('render-node-typescript-express-websocket');
});
app.get('/health.json', (request, response) => response.json({ ok: true }));
/*
app.listen(port, () =>
    {
    console.log(`Serveur démarré sur http://localhost:${port}`);
    });
*/
app.listen(port);
