import mongoose from "mongoose";
const stdSchema = new mongoose.Schema({
  id: String,
  name: String,
  email: String,
  address: String,
});

export default stdSchema;
