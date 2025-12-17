import express from "express";
const app = express();

// function ageCheck(req, res, next) {
//   const age = req.query.age;
//   if (!age || age < 18) {
//     res.send("<h1>Not valid age to acess</h1>");
//   } else {
//     next();
//   }
// }

// app.use(ageCheck);

function ipCheck(req, res, next) {
  const ip = req.socket.remoteAddress;
  console.log("User IP Address:", ip);
  if (ip.includes("192.168.29.232")) {
    res.send("<h1>Your IP is blocked</h1>");
  } else next();
}
// app.use(ipCheck);

app.get("/", (req, res) => {
  res.send("<h1>Home Page</h1>");
});

app.get("/login", ipCheck, (req, res) => {
  res.send("<h1>Login Page</h1>");
});

app.get("/contact", (req, res) => {
  res.send("<h1>Contact Page</h1>");
});

app.listen(8011);
console.log("Server is running on http://localhost:8011");
