import mongoose from "mongoose";

const postScehma = new mongoose.Schema({
  title: {
    type: String
  },
  content: {
    type: String
  },
  username: {
    type: String
  },
  tag: {
    type: String
  },

  // createdAt: {
  //   default: Date.now()
  // }
  
}, { timestamps: true })

const postModel = mongoose.model('posts', postScehma)

export default postModel;