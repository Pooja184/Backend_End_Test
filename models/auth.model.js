import mongoose from "mongoose";
import { Schema } from "mongoose";

const authSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  password:{
    type:String,
    required:true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String,
    enum: ["customer", "owner"],
    default: "customer",
  },
});

export default mongoose.model("User", authSchema);

