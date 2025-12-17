import express from "express";
import nodemailer from "nodemailer";

const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", "./views");

let transpoter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "harshagrwl18@gmail.com",
    pass: "qlvngnqxavqnqtli",
  },
});

app.get("/", (req, resp) => {
  resp.render("page1");
});
app.post("/send-mail", async (req, resp) => {
  console.log(req.body);
  const EmailData = {
    from: "harshgrwl18@gmail.com",
    to: req.body.to,
    subject: req.body.subject,
    text: req.body.message,
  };

  transpoter.sendMail(EmailData, (err, info) => {
    if (err) {
      console.log(err);
      resp.send("Error Occured");
    } else {
      console.log(info);
      resp.send("Email Sent Successfully");
    }
  });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
