import { Server } from 'socket.io';
import { httpServer } from '../http/server.js';
const options = {
    cors: {
        origin: false
    },
    maxHttpBufferSize: 16 * 1024
};
const webSocketServer = new Server(httpServer, options);
/*

io.on('connection', (socket: Socket) =>
    {
    //socket.on('sddsd', ()=>{});
    });
*/
export { webSocketServer };
