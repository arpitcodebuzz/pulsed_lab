const express = require('express')
const routes = express.Router()
const asyncWrap = require('express-async-wrapper')
const productController = require('../controllers/productController')

routes.get('/categorylist', asyncWrap(productController.categorylist))
routes.get('/Subcategorylist', asyncWrap(productController.Subcategorylist))
routes.get('/childCategoryList', asyncWrap(productController.childCategoryList))
routes.get('/productList', asyncWrap(productController.productList))
routes.get('/productDetail', asyncWrap(productController.productDetail))

module.exports = routes;