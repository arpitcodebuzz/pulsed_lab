const express = require('express')
const routes = express.Router();
const asyncWrap = require('express-async-wrapper')
const authRoutes = require('../admin/routes/authRoutes')
const categoryRoutes = require('../admin/routes/categoryRoutes')
const subCategoryRoutes = require('../admin/routes/SubCategoryRoutes')
const childCategoryRoutes = require('../admin/routes/childRoutes')
const productRoutes = require('../admin/routes/productRoutes')
const videoCategoryRoutes = require('../admin/routes/videoCategoryRoutes')
const videoRoutes = require('../admin/routes/videoRoutes')

routes.use('/auth',authRoutes)
routes.use('/category',categoryRoutes)
routes.use('/Subcategory',subCategoryRoutes)
routes.use('/childCategory',childCategoryRoutes)
routes.use('/products',productRoutes)
routes.use('/videoCategory',videoCategoryRoutes)
routes.use('/video',videoRoutes)


module.exports = routes