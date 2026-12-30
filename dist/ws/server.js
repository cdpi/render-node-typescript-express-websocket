//import { Server } from 'socket.io';
//import { ClientToServerEvents, ServerToClientEvents } from './types.js';
function attachSocketIO(httpServer) {
}
const options = {
    cors: {
        origin: false
    },
    maxHttpBufferSize: 16 * 1024
};
//const webSocketServer = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, options);
/*

io.on('connection', (socket: Socket) =>
    {
    //socket.on('sddsd', ()=>{});
    });
*/
export { 
//webSocketServer
attachSocketIO };
