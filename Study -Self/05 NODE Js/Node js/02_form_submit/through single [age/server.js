const http = require("http");
const fs = require("fs");
const querystring = require("querystring");

http
  .createServer((req, resp) => {
    console.log(req.url);
    if (req.url === "/") {
      fs.readFile("index.html", "utf-8", (err, data) => {
        if (err) {
          resp.writeHead(500, { "Content-Type": "text/plain" });
          resp.write("internal server error");
          resp.end();
        } else {
          resp.writeHead(200, { "Content-Type": "text/html" });
          resp.write(data);
          resp.end();
        }
      });
    }
    if (req.url === "/submit") {
      // data form passing
      const arr = [];
      req.on("data", (chunks) => {
        arr.push(chunks);
      });
      req.on("end", () => {
        const data = Buffer.concat(arr);
        console.log(data.toString());

        const redabelData = querystring.parse(data.toString());
        console.log(redabelData);

        // file Creation From form
        const fileData =
          "My NAme Is " +
          redabelData.username +
          " and My age is " +
          redabelData.age;

        //syncronus
        // fs.writeFileSync(redabelData.username + ".txt", fileData);

        // asyncronus
        fs.writeFile(redabelData.username + ".txt", fileData, (err) => {
          if (err) console.log("Error in file creation");
          else console.log("File created successfully");
        });

        resp.writeHead(200, { "Content-Type": "text/html" });
        resp.write(`<h1> Form Submitted </h1>
            <h2> Name : ${redabelData.username} </h2>
            <h2> Age : ${redabelData.age} </h2>

            `);
        resp.end();
      });

      //   resp.writeHead(200, { "Content-Type": "text/html" });
      //   resp.write("<h1> Form Submitted </h1>");
      //   resp.end();
    }
    console.log(req.url);
  })
  .listen(8001);
