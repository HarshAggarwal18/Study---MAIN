const http = require("http");
const fs = require("fs");

const port = process.argv[2];
http
  .createServer((req, resp) => {
    fs.readFile("index.html", (err, data) => {
      if (err) {
        resp.writeHead(300, { "Content-Type": "text/plain" });
        resp.write("internal server error");
        resp.end();
      } else {
        resp.writeHead(200, { "Content-Type": "text/html" });
        resp.write(data);
        resp.end();
        // resp.setHead
      }
    });
  })
  .listen(port);
console.log("Server is running at port " + port);
