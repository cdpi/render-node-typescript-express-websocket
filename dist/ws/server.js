import { Server } from 'socket.io';
const options = {
    cors: {
        origin: false
    },
    maxHttpBufferSize: 16 * 1024
};
const io = new Server(34434, options);
//const io = new WebSocketServer(server, { cors: { origin: false }, maxHttpBufferSize: 16 * 1024 });
/*
io.on('connection', (socket: Socket) =>
    {
    //socket.on('sddsd', ()=>{});
    });
*/
/*
const io = new WebSocketServer(44, { cors: { origin: false }, maxHttpBufferSize: 16 * 1024 });

io.on('connection', (socket: Socket) =>
    {
    //socket.on('sddsd', ()=>{});
    });

function create(): void
    {
    }

export
    {
    create
    };
*/
