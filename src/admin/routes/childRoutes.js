const express = require('express')
const routes = express.Router()
const childController = require('../controllers/childCategoryController')
const asyncWrap = require('express-async-wrapper')
const adminAuthentication = require('../../middlewares/adminAuthentication')


routes.post('/add', adminAuthentication, asyncWrap(childController.add))
routes.get('/list', adminAuthentication, asyncWrap(childController.list))
routes.get('/detail/:id', adminAuthentication, asyncWrap(childController.getchildCategoryById));
routes.post('/edit/:id', adminAuthentication, asyncWrap(childController.updatechildCategory));
routes.delete('/delete/:id', adminAuthentication, asyncWrap(childController.deletechildCategory));

module.exports = routes;
