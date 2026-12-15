import http from "node:http";

const port = Number(process.env.PORT) || 3000;
const body = "This revision site has been taken down.\n";

http
  .createServer((_req, res) => {
    res.writeHead(200, {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
    });
    res.end(body);
  })
  .listen(port, "0.0.0.0");
