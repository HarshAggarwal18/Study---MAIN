import express from "express";
import { handelUser } from "./Controller/UserController.js";

const app = express();

app.set("view engine", "ejs"); //<-- setting an view engine
app.set("views", "../MVC/View"); //<-- setting views directory

app.get("/", handelUser);

app.listen(8011);
console.log("Server is running on http://localhost:8011");
