const USUARIO = 'admin';
const CONTRASENA = '1234';

const estiloRespuesta = `
    body { font-family: Arial, sans-serif; text-align: center; padding: 60px; background: #111; color: #d0d0d0; }
    .caja { background: #1a1a1a; max-width: 420px; margin: auto; padding: 40px; border-top: 3px solid #c9a84c; }
    h2 { letter-spacing: 2px; margin-bottom: 12px; }
    p { color: #888; font-size: 14px; margin-bottom: 20px; }
    a { color: #c9a84c; text-decoration: none; font-size: 14px; }
    a:hover { text-decoration: underline; }
    .sym { font-size: 32px; margin-bottom: 12px; }
`;

const login = (req, res) => {
    const { usuario, contrasena } = req.body;

    if (usuario === USUARIO && contrasena === CONTRASENA) {
        res.cookie('sesionToken', 'ASSASSIN-AUTENTICADO', { maxAge: 600000, httpOnly: true });
        return res.send(`
            <!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Acceso concedido</title>
            <style>${estiloRespuesta}</style></head><body>
            <div class="caja">
                <div class="sym" style="color:#c9a84c">&#9670;</div>
                <h2 style="color:#c9a84c">Bienvenido, ${usuario}</h2>
                <p>Acceso a la Hermandad concedido. La Animus esta lista.</p>
                <a href="/">Volver al foro &rarr;</a>
            </div></body></html>
        `);
    }

    res.status(401).send(`
        <!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Acceso denegado</title>
        <style>${estiloRespuesta}</style></head><body>
        <div class="caja">
            <div class="sym" style="color:#8b1a1a">&#9670;</div>
            <h2 style="color:#8b1a1a">Acceso Denegado</h2>
            <p>Las credenciales no coinciden con ningun Assassin registrado.</p>
            <a href="/">Volver al foro &rarr;</a>
        </div></body></html>
    `);
};

const logout = (req, res) => {
    res.clearCookie('sesionToken');
    res.redirect('/');
};

module.exports = { login, logout };
