const https = require("http");

https
  .createServer((req, resp) => {
    console.log(req.method);
    console.log("-->" + req.url);
    if (req.url === "/") {
      resp.setHeader("Content-Type", "text/html");
      resp.write(`<html>
            <head>
            </head>
            <body>
                <h1> Main </h1>
                <h2> page </h2>
            </body>
            </html>`);
    } else if (req.url === "/login") {
      resp.setHeader("Content-Type", "text/html");
      resp.write("<h1> Login Page </h1>");
    }
    resp.end("server Stop here");
    // process.exit();
  })
  .listen(8001);
console.log("Server is running at port 8001");
