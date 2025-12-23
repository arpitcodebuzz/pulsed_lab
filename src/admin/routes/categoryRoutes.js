const express = require('express')
const routes = express.Router()
const categoryController = require('../controllers/categoryController')
const asyncWrap = require('express-async-wrapper')
const adminAuthentication = require('../../middlewares/adminAuthentication')

routes.post('/add',adminAuthentication,asyncWrap(categoryController.add))
routes.get('/list',adminAuthentication,asyncWrap(categoryController.list))
routes.get('/detail/:id',adminAuthentication,asyncWrap(categoryController.getCategoryById));
routes.post('/edit/:id', adminAuthentication, asyncWrap(categoryController.updateCategory));
routes.delete('/delete/:id', adminAuthentication, asyncWrap(categoryController.deleteCategory));

module.exports = routes