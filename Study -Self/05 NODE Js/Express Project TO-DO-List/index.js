import express from "express";
import path from "path";
import { MongoClient, ObjectId } from "mongodb";
import e from "express";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", "./views");

const url = "mongodb://localhost:27017";
const dbName = "todoDB";
const collectionName = "tasks";
const client = new MongoClient(url);

const connection = async () => {
  const conn = await client.connect();
  // console.log("Connected successfully to MongoDB server");
  const db = conn.db(dbName);
  return db;
};

const publicPath = path.resolve("Public");
app.use(express.static(publicPath));

app.get("/", async (req, res) => {
  const db = await connection();
  const collection = db.collection(collectionName);
  const tasks = collection.find().toArray();
  res.render("ListTask", { tasks: await tasks });
});

app.get("/add", (req, res) => {
  res.render("add");
});

app.post("/add", async (req, res) => {
  const db = await connection();
  const coll = db.collection(collectionName);
  const newTask = req.body;
  const result = coll.insertOne(newTask);
  if (result) {
    console.log("Task added successfully");
    res.redirect("/");
  } else {
    res.send("Error adding task");
  }
});

app.get("/del/:id", async (req, res) => {
  const db = await connection();
  const coll = db.collection(collectionName);
  const delTask = req.params.id;
  const result = coll.deleteOne({ _id: new ObjectId(delTask) });
  if (result) {
    console.log("Task deleted successfully");
    res.redirect("/");
  } else {
    res.send("Error deleting task");
  }
  console.log(req.params.id);
});

app.get("/update/:id", async (req, res) => {
  const db = await connection();
  const coll = db.collection(collectionName);
  const upTask = req.params.id;
  const task = await coll.findOne({ _id: new ObjectId(upTask) });
  if (task) {
    res.render("update", { task });
  } else {
    res.send("Error updating task");
  }
});
app.post("/update/:id", async (req, res) => {
  const db = await connection();
  const coll = db.collection(collectionName);

  const filter = { _id: new ObjectId(req.params.id) };
  const updateDoc = {
    $set: {
      task: req.body.task,
      desc: req.body.desc,
    },
  };
  const result = await coll.updateOne(filter, updateDoc);
  if (result) {
    console.log("Task updated successfully");
    res.redirect("/");
  } else {
    res.send("Error updating task");
  }
});

app.post("/delSelected", async (req, res) => {
  const db = await connection();
  const coll = db.collection(collectionName);
  let idsToDelete = req.body.selectedTask; // Array of selected task IDs
  if (idsToDelete) {
    idsToDelete = [idsToDelete]; // Convert to array if only one ID is selected
  }
  // ISSUE: GET requests do not have a body. You should use POST for this route, or get data from query params.
  // Also, you need to actually delete the tasks from the database.

  console.log(idsToDelete);

  const selectedIds = idsToDelete.map((id) => new ObjectId(id));
  const result = await coll.deleteMany({ _id: { $in: selectedIds } });
  // res.send("ok");
  if (result) {
    console.log("Selected tasks deleted successfully");
    res.redirect("/");
  } else {
    res.send("Error deleting selected tasks");
  }
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
