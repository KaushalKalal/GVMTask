import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

const Post = () => {
  const [posts, setPosts] = useState([]);
  const [message, setMessage] = useState("");
  // const [title, setTitle] = useState("");
  // const [tag, setTag] = useState("");
  // const [content, setContent] = useState("");
  // const [username, setUsername] = useState("");

  const API = "http://localhost:5000/api/post";

  const createPost = async (postData) => {
    postData.preventDefault();
    try {
      const res = await axios.post(`${API}/createPost`, postData);
      console.log("Post Data: ", postData.title);
      setPosts([...posts, res.data.post]);
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Error:", err.message);
    }
  };

  const getPosts = async () => {
    try {
      const res = await axios.get(`${API}/getPosts`);
      setPosts(res.data.posts);
    } catch (err) {
      setMessage("Error:", err.message);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  const deletePost = async (id) => {
    try {
      const res = await axios.delete(`${API}/deletePost/${id}`);
      console.log("Delete response:", res.data);
      setMessage(res.data.message);
      getPosts();
    } catch (err) {
      setMessage("Error:", err.message);
    }
  };

  return (
    <>
      <div>
        <h1>Posts</h1>
        <form onSubmit={createPost}>
          <input
            type="text"
            name="title"
            placeholder="Title"
            onChange={(e) => {
              e.target.value;
              // setTitle(e.target.value);
            }}
          />
          <input
            type="text"
            placeholder="content"
            name="content"
            onChange={(e) => {
              e.target.value;
              // setContent(e.target.value);
            }}
          />
          <input
            type="text"
            placeholder="username"
            name="username"
            onChange={(e) => {
              e.target.value;
              // setUsername(e.targe/t.value);
            }}
          />
          <input
            type="text"
            placeholder="tag"
            name="tag"
            onChange={(e) => {
              e.target.value;
              // setTag(e.target.value);
            }}
          />
          <button>Create</button>
        </form>

        <ul>
          {posts.map((post) => (
            <li key={post._id}>
              <h2>{post.title}</h2>
              <p>{post.content}</p>
              <p>{post.username}</p>
              <p>{post.tag}</p>
              <button onClick={() => deletePost(post._id)}>Delete Post</button>
            </li>
          ))}
          {/* <h5>{message}</h5> */}
        </ul>
      </div>
    </>
  );
};

export default Post;
