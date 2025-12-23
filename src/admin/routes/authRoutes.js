const express = require('express')
const routes = express.Router();
const asyncWrap = require('express-async-wrapper')
const adminController = require('../controllers/authController')

routes.post('/login', asyncWrap(adminController.login))
routes.get('/dashboard',asyncWrap(adminController.dashboard))

module.exports = routes