const http = require("http");

http
  .createServer((req, resp) => {
    resp.setHeader("Content-Type", "text/html");
    resp.write(`<html>
            <head>
            </head>
            <body>
                <h1> headisdang </h1>
                <h2> as;ldsa </h2>
            </body>
            </html>`);
    resp.end("server Stop here");
    // process.exit();
  })
  .listen(8002);
console.log("Server is running at port 8002");
