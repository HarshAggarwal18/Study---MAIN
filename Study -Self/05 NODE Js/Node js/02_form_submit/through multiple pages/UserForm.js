const fs = require("fs");
const UserFrom = (req, resp) => {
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
};
module.exports = UserFrom;
// export default UserFrom;
