const express = require('express')
const routes = express.Router()
const ProductController = require('../controllers/productController')
const asyncWrap = require('express-async-wrapper')
const adminAuthentication = require('../../middlewares/adminAuthentication')
const upload = require('../../middlewares/uploads')


routes.post('/add', adminAuthentication, upload.single('image'), asyncWrap(ProductController.add))
routes.get('/list', adminAuthentication, asyncWrap(ProductController.list))
routes.get('/detail/:id', adminAuthentication, asyncWrap(ProductController.getProductById));
routes.post('/edit/:id', adminAuthentication,upload.single('image'), asyncWrap(ProductController.updateProduct));
routes.delete('/delete/:id', adminAuthentication, asyncWrap(ProductController.deleteProduct));

module.exports = routes;
