import postModel from "../models/post.model.js"

export const creatPost = async (req, res) => {
  const { title, content, username, tag } = req.body
  try {

    console.log("Body : ", req.body)
    if (title) return res.status(400).json({ message: "This post already exist" })

    const post = await postModel.create({
      title,
      content,
      username,
      tag
    })
    await post.save()
    res.status(200).json({ message: "Post created", post })
  } catch (err) {
    res.status(400).json({ message: "Error : ", err })
  }
}

export const getPost = async (req, res) => {
  try {
    const posts = await postModel.find()

    res.status(200).json({ message: "All Posts", posts })
  } catch (err) {
    res.status(400).json({ message: "Error : ", err })
  }
}

export const deletePost = async (req, res) => {
  const postId = req.params.id;
  console.log("ubiuguibgb", req.params)
  try {
    const deletedPost = await postModel.findByIdAndDelete(postId)

    res.status(200).json({ message: "Post deleted", deletedPost })
  } catch (err) {
    res.status(400).json({ message: "Error : ", err })
  }
}

export const searchPost = async (req, res) => {
  try {
    const { char } = req.params
    const post = await postModel.find({ title: { $regex: char, $options: 'i' } })

    res.status(200).json({ message: "post : ", post })

  } catch (err) {
    res.status(400).json({ message: "Error : ", err })
  }
}

// export default getPost

