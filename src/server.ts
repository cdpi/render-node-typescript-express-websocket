
import { httpServer } from './http/server.js';

const port = Number(process.env.PORT || 3000);

httpServer.listen(port);
