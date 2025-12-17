import mongoose from "mongoose";
import stdSchema from "../Schema/studentSchema.js";

// const studentModel = mongoose.model("stdColl", stdSchema, "stdColl");
const StdModel = mongoose.model("StdColl", stdSchema, "StdColl");
export default StdModel;
