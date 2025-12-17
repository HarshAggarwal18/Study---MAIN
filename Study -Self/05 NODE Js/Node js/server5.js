const https = require("https");

const arg = process.argv;
console.log("------ " + arg);

const port = arg[2];
console.log("port = " + port);
https
  .createServer((req, resp) => {
    // console.log(req.method);
    resp.write("<h1> headisdang </h1>");
    resp.end("server Stop here");
  })
  .listen(4300);
console.log("Server is running at port " + port);
