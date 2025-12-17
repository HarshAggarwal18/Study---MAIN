import express from "express";
import { MongoClient } from "mongodb";

const app = express();

const client = new MongoClient("mongodb://localhost:27017");

app.set("view engine", "ejs");
app.set("views", "./view");
app.get("/", async (req, resp) => {
  await client.connect();
  const db = client.db("SchoolDb");
  const collection = db.collection("SchoolDb");
  const res = await collection.find().toArray();

  resp.render("page1", { res });
});
app.listen(3000);
console.log("Server is running on http://localhost:3000");
