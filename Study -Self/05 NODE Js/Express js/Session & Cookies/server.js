import express from "express";

const app = express();
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.urlencoded({ extended: true }));

app.get("/loginForm", (req, resp) => {
  resp.render("loginForm");
});

app.post("/login", (req, resp) => {
  resp.setHeader("set-Cookie", "isLoggedIn=true");
  resp.setHeader("set-Cookie", "username=" + req.body.username);
  resp.render("welcome");
});

app.get("/", (req, resp) => {
  let cookieData = req.get("cookie");
    cookieData = cookieData.split(";");
    cookieData = cookieData[1].split("=");
  console.log(cookieData);
  resp.render("home", { ck: cookieData[1] });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
