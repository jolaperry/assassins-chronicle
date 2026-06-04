// PASO 1: SE IMPORTA Y DEFINIMOS EL PUERTO
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
const PORT = 3000;

const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');

// PASO 2: Middlewares esenciales (Semana 5 y 6)
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(logger);

// PASO 3: Rutas
const authRoutes = require('./routes/authRoutes');
const contactRoutes = require('./routes/contactRoutes');
app.use(authRoutes);
app.use(contactRoutes);

app.use(errorHandler);

// PASO 4: Mensaje de servidor corriendo
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
