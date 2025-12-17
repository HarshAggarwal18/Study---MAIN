import express from "express";

const app = express();

app.use(express.urlencoded({ extended: false }));
app.set("view engine", "ejs"); //<-- setting an view engine
app.get("/", (req, res) => {
  res.render("index", { name: "harsh", email: "ahrsh@gmail.com", age: 22 });
});

app.get("/form", (req, res) => {
  res.render("form");
  // const body = req.body;
});
app.post("/submit", (req, res) => {
  const postData = req.body;
  res.render("submit", {
    name: postData.name,
    email: postData.email,
    age: postData.age,
  });
  console.log(req.body);
});

app.get("/users", (req, res) => {
  const users = ["harsh", "ram", "shyam", "mohan"];
  res.render("user", { users: users });
});
app.listen(8011);
console.log("Server is running on http://localhost:8011");
