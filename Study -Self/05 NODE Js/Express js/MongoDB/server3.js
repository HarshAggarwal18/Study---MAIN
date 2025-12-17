import express from "express";
import { MongoClient } from "mongodb";

const app = express();
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = "SchoolDb";

// app.set("view engine", "ejs");
// app.set("views", "./view");
client.connect().then((conn) => {
  console.log("Connected successfully to MongoDB server");
  const db = conn.db(dbName);
  const collection = db.collection("SchoolDb");
  app.get("/api", async (req, resp) => {
    const res = await collection.find().toArray();
    resp.send(res);
    // resp.render("page1", { res });
  });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
