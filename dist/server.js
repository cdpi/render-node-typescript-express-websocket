import { createServer } from 'node:http';
//import { Server as WebSocketServer, type Socket } from 'socket.io';
import { app } from './website.js';
const port = Number(process.env.PORT || 3000);
const server = createServer(app);
//const io = new WebSocketServer(server, { cors: { origin: false }, maxHttpBufferSize: 16 * 1024 });
/*
io.on('connection', (socket: Socket) =>
    {
    //socket.on('sddsd', ()=>{});
    });
*/
//app.listen(port);
server.listen(port, '0.0.0.0');
