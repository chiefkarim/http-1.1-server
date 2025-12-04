import type { Socket } from "net";

function newConnection(socket: Socket): void {
  console.info("New conection ", socket.remoteAddress, socket.remotePort);

  socket.on("end", () => console.info("EOF."));
  socket.on("data", (data: Buffer) => {
    console.info(`data:${data}`);
    socket.write(data);

    if (data.includes("q")) {
      console.info("closing connection...");
      socket.end();
    }
  });
}
export { newConnection };
