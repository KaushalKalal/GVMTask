import mongoose from "mongoose";

export const db = () => {
  mongoose.connect(process.env.MONGOURI)
    .then(() => console.log("DB Connected"))
    .catch((err) => console.log("DB Error", err))
}