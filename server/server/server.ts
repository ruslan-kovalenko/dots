const express = require("express");
const http = require("http");
const path = require("path");
import SocketServer from "./socket";

const app = express();
const server = http.createServer(app);

const socketServer = SocketServer.getInstance();
socketServer.start(server);

const port = Number(process.env.PORT) || 3000;
const clientDist = path.join(__dirname, "../../client/dist");

app.use(express.static(clientDist));
app.get("*", (_req, res) => {
  res.sendFile(path.join(clientDist, "index.html"), (err) => {
    if (err) res.status(404).end();
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`server is running on ${port}`);
});
