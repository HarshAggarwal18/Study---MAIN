const http = require("http");
http
  .createServer((req, resp) => {
    resp.write("<h1> headisdang </h1>");
    // resp.write("Hello World\n");

    resp.end("server Stop here");
  })
  .listen(8001);
console.log("Server is running at port 8001");

http
  .createServer((req, resp) => {
    resp.write("<h1> headisdang </h1>");
    // resp.write("Hello World\n");

    resp.end("server Stop here");
  })
  .listen(8002);
