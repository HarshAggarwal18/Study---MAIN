import express from "express";
import multer from "multer";
import path from "path";
const app = express();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage });

app.get("/", (req, resp) => {
  const absPath = path.resolve("./index.html");
  resp.sendFile(absPath);
});

app.post("/upload", upload.single("myfile"), (req, resp) => {
  resp.send({ message: "File uploaded successfully", file: req.file });
});
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
