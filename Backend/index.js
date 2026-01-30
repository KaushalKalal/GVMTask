import express from 'express'
import dotenv from 'dotenv'
import { db } from './config/db.js'
import postRoute from './routes/post.route.js'
import cors from 'cors'

const app = express()
dotenv.config()

app.use(cors())

app.use(express.json())

app.get('/', (req, res) => {
  console.log("HII")
})

app.use('/api/post', postRoute)

const PORT = process.env.PORT

db()

app.listen(PORT, () => {
  console.log(`Server is running ${PORT}`)
})