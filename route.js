const express = require('express')
const {getWeather} = require('./controller')
const router = express.Router()

router.get('/getWeather',getWeather)

module.exports = router