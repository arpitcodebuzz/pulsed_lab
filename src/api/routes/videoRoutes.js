const express = require('express')
const routes = express.Router()
const asyncWrap = require('express-async-wrapper')
const videoController = require('../../api/controllers/videoController')

routes.get('/videolist',asyncWrap(videoController.videolist))

module.exports = routes;