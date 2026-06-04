const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateLogin } = require('../middlewares/validator');

router.post('/login', validateLogin, authController.login);
router.get('/logout', authController.logout);

module.exports = router;
