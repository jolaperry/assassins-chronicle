const validateContact = (req, res, next) => {
    const { nombre, email, mensaje } = req.body;
    if (!nombre || !email || !mensaje) {
        return res.status(400).send(`
            <h2 style="color:red; font-family:Arial; text-align:center; margin-top:60px;">
                Error: Todos los campos del formulario son obligatorios.
            </h2>
            <p style="text-align:center;"><a href="/">Volver</a></p>
        `);
    }
    next();
};

const validateLogin = (req, res, next) => {
    const { usuario, contrasena } = req.body;
    if (!usuario || !contrasena) {
        return res.status(400).send(`
            <h2 style="color:red; font-family:Arial; text-align:center; margin-top:60px;">
                Error: Debes ingresar usuario y contrasena.
            </h2>
            <p style="text-align:center;"><a href="/">Volver</a></p>
        `);
    }
    next();
};

module.exports = { validateContact, validateLogin };
