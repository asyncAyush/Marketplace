const express = require('express')
const validators = require('../middlewares/validator.middleware')
const authcontroller = require('../controllers/auth.controller')
const  authMiddleware  = require('../middlewares/auth.middlewares')
const router = express.Router()


router.post('/register', validators.registerUserValidation, authcontroller.registerUser)
router.post('/login', validators.loginUserValidation, authcontroller.loginUser)
router.get('/me', authMiddleware.authMiddleware, authcontroller.getCurrentUser)
module.exports = router
