import express from "express";
import UserData from "./UserData.json" with { type: "json" };
const app = express();

app.get("/", (req, res) => {
  res.send(UserData);
});

app.get("/user/:id", (req, res) => {
    const id = req.params.id;
    const user = UserData.filter((u) => u.id == id);
    if(user.length>0){
        res.send(user);}
    else
        res.send({message:"User not found"});
});
app.listen(8011);
console.log("Server is running on http://localhost:8011");