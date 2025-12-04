import * as net from "net";
import { newConnection } from "./utils.js";

let server = net.createServer({ allowHalfOpen: true });
server.on("connection", newConnection);
server.on("error", (error) => {
  throw error;
});

server.listen({ host: "127.0.0.1", port: 3000 });
