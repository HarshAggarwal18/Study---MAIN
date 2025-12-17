const http = require("http");
const fs = require("fs");
const querystring = require("querystring");

http
  .createServer((req, resp) => {
    // ===================
    let collectHandelData = fs.readFileSync("header.html", "utf-8");
    // ===================
    let file = "index";
    if (req.url != "/") file = req.url;
    // ===================
    if (req.url != "/style.css") {
      fs.readFile(file + ".html", "utf-8", (err, data) => {
        if (err) {
          resp.writeHead(500, { "Content-Type": "text/plain" });
          resp.write(`${file} page server error`);
          resp.end();
        } else {
          resp.writeHead(200, { "Content-Type": "text/html" });
          resp.write(collectHandelData + "" + data);
          resp.end();
        }
      });
    } else if (req.url === "/style.css") {
      fs.readFile("style.css", "utf-8", (err, data) => {
        if (err) {
          resp.writeHead(500, { "Content-Type": "text/plain" });
          resp.write("Css server error");
          resp.end();
        } else {
          resp.writeHead(200, { "Content-Type": "text/css" });
          resp.write(data);
          resp.end();
        }
      });
    }
  })
  .listen(3000);
