const http = require("http");

const arr = [
  {
    id: 1,
    name: "headisdang",
    email: "nigga@gmail.com",
  },
  {
    id: 2,
    name: "as;ldsa",
    email: "asadsa@gmail.com",
  },
  {
    id: 3,
    name: "qweqwe",
    email: "asd@adf",
  },
];

http
  .createServer((req, resp) => {
    resp.setHeader("Content-Type", "application/json");
    resp.end(JSON.stringify(arr));
  })
  .listen(8001);
console.log("Server is running at port 8001");
