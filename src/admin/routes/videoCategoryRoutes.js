const express = require('express')
const routes = express.Router()
const VideocategoryController = require('../controllers/videoCategoryController')
const asyncWrap = require('express-async-wrapper')
const adminAuthentication = require('../../middlewares/adminAuthentication')

routes.post('/add', adminAuthentication, asyncWrap(VideocategoryController.add))
routes.get('/list', adminAuthentication, asyncWrap(VideocategoryController.list))
routes.get('/detail/:id', adminAuthentication, asyncWrap(VideocategoryController.getCategoryById));
routes.post('/edit/:id', adminAuthentication, asyncWrap(VideocategoryController.updateCategory));
routes.delete('/delete/:id', adminAuthentication, asyncWrap(VideocategoryController.deleteCategory));

module.exports = routes