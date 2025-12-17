const http = require("http");
const fs = require("fs");

console.log(process.argv[2]);

const operation = process.argv[2];

if (operation === "write") {
  const fileName = process.argv[3];
  const fileData = process.argv[4];
  fs.writeFileSync("file/" + fileName + ".txt", fileData);
} else if (operation === "read") {
  const data = fs.readFileSync("file/" + process.argv[3] + ".txt", "utf-8");
  console.log(data);
} else if (operation === "update") {
  const fileName = process.argv[3];
  const fileData = process.argv[4];
  fs.appendFileSync("file/" + fileName + ".txt", fileData);
} else if (operation === "delete") {
  fs.unlinkSync("file/" + process.argv[3] + ".txt");
}
