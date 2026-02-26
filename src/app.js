const express = require('express')
const app = express()

app.use(express.json())

const tasksRoutes = require('./routes/tasks.routes')

app.use(tasksRoutes)

app.get('/', (req, res) => {
  res.send('server is running!')
})

module.exports = app