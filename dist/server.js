import { httpServer } from './http/server.js';
//import { Server as WebSocketServer, type Socket } from 'socket.io';
//const io = new WebSocketServer(server, { cors: { origin: false }, maxHttpBufferSize: 16 * 1024 });
/*
io.on('connection', (socket: Socket) =>
    {
    //socket.on('sddsd', ()=>{});
    });
*/
const port = Number(process.env.PORT || 3000);
httpServer.listen(port, '0.0.0.0');
