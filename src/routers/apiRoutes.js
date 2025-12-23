const express = require('express')
const routes = express.Router()
const asyncWrap = require('express-async-wrapper')
const ProductRoutes = require('../api/routes/productRoutes')
const videoRoutes = require('../api/routes/videoRoutes')


routes.use('/products', ProductRoutes)
routes.use('/videos',videoRoutes)

module.exports = routes;