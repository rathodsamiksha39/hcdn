const express = require("express");
const http = require("http");
const httpProxy = require("http-proxy");

const app = express();

const proxy = httpProxy.createProxyServer({
  target: "https://eclipse.satishserver.ggff.net:443",
  ws: true,
  changeOrigin: true
});

app.use((req, res) => {
  proxy.web(req, res);
});

const server = http.createServer(app);

server.on("upgrade", (req, socket, head) => {
  proxy.ws(req, socket, head);
});

server.listen(process.env.PORT, () => {
  console.log("Server running");
});
