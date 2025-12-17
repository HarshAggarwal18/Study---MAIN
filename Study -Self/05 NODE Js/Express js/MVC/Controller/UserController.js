import { getUsers } from "../Model/UserModel.js";
export function handelUser(req, res) {
  //   res.send("Hello from MVC");
  res.render("User", { users: getUsers() });
}
