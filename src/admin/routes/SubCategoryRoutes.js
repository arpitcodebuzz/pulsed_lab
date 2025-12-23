const express = require('express')
const routes = express.Router()
const SubcategoryController = require('../controllers/subCategoryController')
const asyncWrap = require('express-async-wrapper')
const adminAuthentication = require('../../middlewares/adminAuthentication')

routes.post('/add',adminAuthentication,asyncWrap(SubcategoryController.add))
routes.get('/list',adminAuthentication,asyncWrap(SubcategoryController.list))
routes.get('/detail/:id',adminAuthentication,asyncWrap(SubcategoryController.getSubCategoryById));
routes.post('/edit/:id', adminAuthentication, asyncWrap(SubcategoryController.updateSubCategory));
routes.delete('/delete/:id', adminAuthentication, asyncWrap(SubcategoryController.deleteSubCategory));

module.exports = routes