import express from 'express'
import { creatPost, deletePost, getPost } from '../controllers/post.controller.js';

const router = express.Router()

router.post('/createPost', creatPost)

router.get('/getPosts', getPost)

router.delete('/deletePost/:id', deletePost)


export default router;