import express from "express";
import { MongoClient } from "mongodb";

const app = express();

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
// let ans ;
async function connectToDB() {
  await client.connect();
  const db = client.db("SchoolDb");
  const collection = db.collection("SchoolDb");
  const result = await collection.find().toArray();
  // ans = result;
  console.log("Users:", result);
}

connectToDB().catch(console.error);

app.get("/", (req, res) => {
  res.send("Hello from MongoDB");
  // res.send(ans);
});
app.listen(8011);
console.log("Server is running on http://localhost:8011");
