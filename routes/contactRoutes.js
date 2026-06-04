const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { validateContact } = require('../middlewares/validator');

router.post('/contacto', validateContact, contactController.enviarContacto);

module.exports = router;
