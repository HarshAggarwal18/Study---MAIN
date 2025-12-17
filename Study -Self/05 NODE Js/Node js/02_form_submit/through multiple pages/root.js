const http = require("http");
const UserForm = require("./UserForm");
const submitResponse = require("./submitResponse");

http
  .createServer((req, resp) => {
    // resp.writeHead(200, { "Content-Type": "text/html" });
    if (req.url === "/") UserForm(req, resp);
    else if (req.url === "/submit") submitResponse(req, resp);
    else {
      resp.writeHead(404, { "Content-Type": "text/html" });
      // resp.write("<h1> 404 Page Not Found </h1>");
      resp.end("eneded everything");
    }
  })
  .listen(8000);
console.log("Server is running at port 8000");
