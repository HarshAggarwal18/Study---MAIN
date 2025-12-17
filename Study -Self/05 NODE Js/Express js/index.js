import express from "express";
import home from "./pages/home.js";
import About from "./pages/About.js";
import login from "./pages/login.js";
import path from "path";
const app = express();

const publicPath = path.resolve("./pages/public");
console.log(publicPath);
app.use(express.static(publicPath)); //middleware for static file

app.get("/", (req, res) => {
  //   res.send("<h1>Hello World </h1>");
  res.send(home());
});

app.get("/about", (req, res) => {
  res.send(About());
});

app.get("/login", (req, res) => {
  // res.send(login());
  const AbsPath = path.resolve("./pages/loginForm.html");
  res.type("html");
  res.sendFile(AbsPath);
});

app.use((req, resp) => {
  //for unfounded page && midle ware
  resp.sendFile(path.resolve("./pages/404.html"));
});

app.listen(3000);
console.log("Server is running on http://localhost:3000");
