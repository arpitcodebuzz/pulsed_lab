const express = require('express')
const routes = express.Router()
const videoController = require('../controllers/videoController')
const asyncWrap = require('express-async-wrapper')
const adminAuthentication = require('../../middlewares/adminAuthentication')

routes.post('/add', adminAuthentication, asyncWrap(videoController.add))
routes.get('/list', adminAuthentication, asyncWrap(videoController.list))
routes.get('/detail/:id', adminAuthentication, asyncWrap(videoController.getVideoById));
routes.post('/edit/:id', adminAuthentication, asyncWrap(videoController.updateVideo));
routes.delete('/delete/:id', adminAuthentication, asyncWrap(videoController.deleteVideo));

module.exports = routes