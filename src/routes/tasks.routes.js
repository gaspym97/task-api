const express = require('express')

const router = express.Router()

const { getTasks } = require('../controllers/tasks.controller') 
const { get } = require('../app')

router.get('/tasks', getTasks)

module.exports = router