const estiloRespuesta = `
    body { font-family: Arial, sans-serif; text-align: center; padding: 60px; background: #111; color: #d0d0d0; }
    .caja { background: #1a1a1a; max-width: 420px; margin: auto; padding: 40px; border-top: 3px solid #8b1a1a; }
    h2 { letter-spacing: 2px; margin-bottom: 12px; }
    p { color: #888; font-size: 14px; margin-bottom: 20px; line-height: 1.6; }
    a { color: #c9a84c; text-decoration: none; font-size: 14px; }
    a:hover { text-decoration: underline; }
    .sym { margin-bottom: 12px; } .sym img { height: 40px; width: auto; }
`;

const enviarContacto = (req, res) => {
    const { nombre, email, mensaje } = req.body;

    res.send(`
        <!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Mensaje enviado</title>
        <style>${estiloRespuesta}</style></head><body>
        <div class="caja">
            <div class="sym"><img src="/images/logo_asc.png" alt=""></div>
            <h2 style="color:#c9a84c">Gracias, ${nombre}</h2>
            <p>Tu mensaje fue recibido.<br>
            Nos pondremos en contacto a <strong style="color:#aaa">${email}</strong> pronto.</p>
            <a href="/">Volver al foro &rarr;</a>
        </div></body></html>
    `);
};

module.exports = { enviarContacto };
