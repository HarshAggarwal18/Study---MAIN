import express from "express";
const app = express();

app.get("/", (req, res) => {
  const UserArr = ["harsh", "ram", "shyam", "mohan"];
  let data = "<ul>";
  for (let i = 0; i < UserArr.length; i++) {
    data += `<li> open
             <a href="user/${UserArr[i]}">  ${UserArr[i]} </a>
             page </li>`;
  }
  data += "</ul>";
  res.send(data);
});

app.get("/user/:name", (req, res) => {
  const name = req.params.name;
  res.send(`<h1>Welcome to ${name} page</h1>`);
});
app.listen(8011);
console.log("Server is running on http://localhost:8011");
