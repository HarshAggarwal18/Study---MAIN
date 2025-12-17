import express from "express";
import session from "express-session";

const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", "./views");

app.use(
  session({
    secret: "mySecretKey",
    resave: false,
    saveUninitialized: false,
  })
);

app.get("/loginForm", (req, resp) => {
  resp.render("loginForm");
});
app.post("/login", (req, resp) => {
  req.session.data = req.body;
  console.log(req.session);
  console.log(req.session.data.username);
  resp.render("welcome");
});
app.get("/", (req, resp) => {
  let dt = req.session.data;
  console.log(dt);
  resp.render("home", { ck: dt ? dt.username : null });
});
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
