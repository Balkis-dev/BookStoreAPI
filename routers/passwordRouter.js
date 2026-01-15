const express = require('express');
const router = express.Router();
const {  getForgetPasswordView, sendForgotPasswordLinkView, getResetPasswordView, getThePasswordView } = require('../controllers/passwordController');

router.get('/forgot-password', getForgetPasswordView);
router.post('/forgot-password',sendForgotPasswordLinkView);

 router.get("/reset-password/:userId/:token" , getResetPasswordView)
router.post("/reset-password/:userId/:token" , getThePasswordView )


module.exports = router ;