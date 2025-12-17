import { name } from "ejs";
import express from "express";
import cors from "cors";
const app = express();

app.use(cors());

app.get("/", (req, resp) => {
  resp.send({
    id: 1,
    name: "Ravi",
    email: "ravi@gmail.com",
    address: "Hyd",
    phone: 12345,
  });
});
app.listen(8011, () => {
  console.log("Server is running on http://localhost:8011");
});
