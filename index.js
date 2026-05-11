require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('Do today what others wont and achieve tomorrow what others can')
})
app.get('/youtube', (req, res) => {
  res.send("<h2> The expert in anything was once a beginner </h2>")
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
