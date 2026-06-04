const logger = (req, res, next) => {
    const fecha = new Date().toLocaleString('es-CL');
    console.log(`[${fecha}] ${req.method} ${req.url}`);
    next();
};

module.exports = logger;
