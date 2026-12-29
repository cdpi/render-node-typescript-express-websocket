
import { httpServer } from './http/server.js';

const port = Number(process.env.PORT || 3000);

//httpServer.listen(port, '0.0.0.0');
httpServer.listen(port);
