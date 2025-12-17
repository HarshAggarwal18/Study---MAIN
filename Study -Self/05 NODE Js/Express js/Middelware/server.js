import express from "express";
const app = express();

const checkRoute = (req, res, next) => {
  console.log("Middleware accessing :", req.url);
  next();
};
app.use(checkRoute);

app.get("/", (req, res, next) => {
  res.send("<h1>This is Middleware</h1>");
});

app.get("/about", (req, res) => {
  res.send("<h1>This is About Page</h1>");
});
app.listen(8011);
console.log("Server is running on http://localhost:8011");
