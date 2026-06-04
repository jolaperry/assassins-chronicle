const errorHandler = (err, req, res, next) => {
    console.error('Error del servidor:', err.message);
    res.status(500).send(`
        <h2 style="color:red; font-family:Arial; text-align:center; margin-top:60px;">
            Error interno del servidor
        </h2>
        <p style="text-align:center;"><a href="/">Volver al inicio</a></p>
    `);
};

module.exports = errorHandler;
