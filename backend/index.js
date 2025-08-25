import express from 'express'
import connectDB from './database.js'
import Authroutes from './routes/Auth.js'
const app = express()
const port = 2000
import cors from 'cors'

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/api/auth', Authroutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
