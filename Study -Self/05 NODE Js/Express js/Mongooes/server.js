import mongoose from "mongoose";
import express from "express";
// import StdModel from "../Model/studentModel";
import StdModel from "./Model/studentModel.js";

const app = express();

app.use(express.json());

async function conn() {
  await mongoose.connect("mongodb://localhost:27017/SchoolDb").then(() => {
    console.log("Connected successfully to MongoDB server");
  });
}

conn();
app.get("/", async (req, resp) => {
  const studentData = await StdModel.find();
  resp.send(studentData);
  console.log(studentData);
});

app.post("/save", async (req, resp) => {
  const newStudent = await StdModel.create(req.body);
  resp.send(newStudent);
});

app.put("/update/:id", async (req, resp) => {
  const id = req.params.id;
  const stdData = await StdModel.findByIdAndUpdate(id, { ...req.body });
  resp.send({ message: "Data Updated", data: stdData });
});

app.delete("/delete/:id", async (req, resp) => {
  const id = req.params.id;
  const stdData = await StdModel.findByIdAndDelete(id);
  resp.send({ message: "Data Deleted", data: stdData });
});
// async function connectMongoees() {
//   await mongoose.connect("mongodb://localhost:27017/SchoolDb");
//   console.log("Connected successfully to MongoDB server");

//   const stdSchema = new mongoose.Schema({
//     id: String,
//     name: String,
//     email: String,
//     address: String,
//   });

//   // Specify both model name and actual collection name
//   const StdModel = mongoose.model("StdColl", stdSchema, "StdColl");

//   const res = await StdModel.find();
//   console.log(res);
// }

// connectMongoees();

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
