import express from "express";
import path from "path";
const app = express();

// build in middel ware
app.use(express.urlencoded({ extended: false }));
app.use(express.static("../pages/public"));

app.get("/", (req, res) => {
  res.sendFile("D:/study/Study -Self/NODE Js/Express js/pages/loginForm.html");
});

// app.get("/submit-login", (req, res) => {
//   const { username, password } = req.query;
//   if (username === "admin" && password === "12345") {
//     res.send("<h1>Login Successful</h1>");
//   } else {
//     res.send("<h1>Login Failed</h1>");
//   }
// });

// post method
app.post("/submit-login", (req, res) => {
  console.log(req.body);
  const { username, password } = req.body;
  if (username === "admin" && password === "12345") {
    res.send("<h1>Login Successful</h1>");
  } else {
    res.send("<h1>Login Failed</h1>");
  }
});

app.listen(8011);
console.log("Server is running on http://localhost:8011");
