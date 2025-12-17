// saving data in mmongo Db
import { MongoClient, ObjectId } from "mongodb";
import express from "express";
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", "./view");
const client = new MongoClient("mongodb://localhost:27017");

client.connect().then(() => {
  console.log("Connected successfully to MongoDB server");

  app.get("/", (req, resp) => {
    resp.render("page2");
  });

  app.set("view engine", "ejs");
  app.set("views", "./view");

  const collectionName = "stdColl";

  //==================>       to view all data
  app.get("/view", async (req, resp) => {
    await client.connect();
    const db = client.db("SchoolDb");
    const collection = db.collection(collectionName);
    const res = await collection.find().toArray();

    resp.render("page1", { res });
  });

  //==================>       Crud : Insert data
  app.post("/add-std", (req, resp) => {
    resp.send("data Saved " + JSON.stringify(req.body));
    const collection = client.db("SchoolDb").collection(collectionName);
    collection.insertOne(req.body);
    // console.log(req.body);
  });

  //==================>       Crud : delete data
  app.delete("/delStd/:id", async (req, resp) => {
    const collection = client.db("SchoolDb").collection(collectionName);
    const res = await collection.deleteOne({
      _id: new ObjectId(req.params.id),
    });

    if (res.deletedCount > 0)
      resp.send({ message: "data deleted", sucess: true });
    else resp.send({ message: "data not found", sucess: false });
  });

  //==================>       delete using get method
  app.get("/get/delStd/:id", async (req, resp) => {
    const collection = client.db("SchoolDb").collection(collectionName);
    const res = await collection.deleteOne({
      _id: new ObjectId(req.params.id),
    });

    if (res.deletedCount > 0) resp.send("data deleted");
    else resp.send("data not found");
  });

  // ==================>      Crud : Fidn
  app.get("/findStd/:id", async (req, resp) => {
    const collection = client.db("SchoolDb").collection(collectionName);
    const res = await collection.findOne({
      _id: new ObjectId(req.params.id),
    });
    resp.render("page3", { res });
  });

  //==================>       Crud : Update
  app.post("/updStd/:id", async (req, resp) => {
    const collection = client.db("SchoolDb").collection(collectionName);
    const filter = { _id: new ObjectId(req.params.id) };
    const update = { $set: req.body };
    const res = await collection.updateOne(filter, update);
    console.log(res);
    resp.redirect("/view");
  });
});

app.listen(8011);
console.log("Server is running on http://localhost:8011");
