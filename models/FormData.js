import mongoose from "mongoose";

const formDataSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
}, { timestamps: true });

export default mongoose.model("FormData", formDataSchema);
