
import { type Exchange } from '../lib/socket.js';

interface Protocol
	{
	dsd: Exchange<{name: string}, {code: string}>;
	}

/**
 * Types for the events received from the clients.
 *
 * @example
 * interface ClientToServerEvents {
 *   hello: (arg: string) => void;
 * }
 *
 * const io = new Server<ClientToServerEvents>();
 *
 * io.on("connection", (socket) => {
 *   socket.on("hello", (arg) => {
 *     // `arg` is inferred as string
 *   });
 * });
 */

/**
 * Types for the events sent to the clients.
 *
 * @example
 * interface ServerToClientEvents {
 *   hello: (arg: string) => void;
 * }
 *
 * const io = new Server<DefaultEventMap, ServerToClientEvents>();
 *
 * io.emit("hello", "world");
 */

export
	{
	Protocol
	};
