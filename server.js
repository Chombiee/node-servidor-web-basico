// Importamos los módulos necesarios:
// http: para crear el servidor
// fs y path: para poder leer y servir el archivo CSS
const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

// Creamos el servidor HTTP
const server = http.createServer((req, res) => {

    // Obtenemos la URL y el método HTTP de la petición
    const url = req.url;
    const method = req.method;

//css
    if (url === '/styles.css') {
        const cssPath = path.join(__dirname, 'styles.css');

        fs.readFile(cssPath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Error al cargar el CSS');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.end(data);
        });
        return;
    }

//ENDPOINT PRINCIPAL /
// Responde solo a GET mostrando fecha y hora del servidor
    if (url === '/' && method === 'GET') {

        const now = new Date();

        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
            <html>
                <head>
                    <title>Fecha y Hora</title>
                    <link rel="stylesheet" href="/styles.css">
                </head>
                <body>
                    <div class="container">
                        <h1>Información del Servidor</h1>
                        <p>Día: ${now.toLocaleDateString('es-ES', { weekday: 'long' })}</p>
                        <p>Fecha: ${now.toLocaleDateString()}</p>
                        <p>Hora: ${now.toLocaleTimeString()}</p>
                    </div>
                </body>
            </html>
        `);
    }
//ENDPOINT /random-data
//GET: palabra aleatoria
//Put: número aleatorio
// Otros métodos: mensaje estándar
    else if (url === '/random-data') {

        // Método GET → palabra aleatoria
        if (method === 'GET') {
            const length = Math.floor(Math.random() * 8) + 3;
            const chars = 'abcdefghijklmnopqrstuvwxyz';
            let word = '';

            for (let i = 0; i < length; i++) {
                word += chars[Math.floor(Math.random() * chars.length)];
            }

            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`
                <html>
                    <head>
                        <title>Palabra Aleatoria</title>
                        <link rel="stylesheet" href="/styles.css">
                    </head>
                    <body>
                        <div class="container">
                            <h1>Palabra Aleatoria</h1>
                            <p>${word}</p>
                        </div>
                    </body>
                </html>
            `);
        }

        // Método PUT → número aleatorio
        else if (method === 'PUT') {
            const number = Math.floor(Math.random() * (50000 - 10 + 1)) + 10;

            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`
                <html>
                    <head>
                        <title>Número Aleatorio</title>
                        <link rel="stylesheet" href="/styles.css">
                    </head>
                    <body>
                        <div class="container">
                            <h1>Número Aleatorio</h1>
                            <p>${number}</p>
                        </div>
                    </body>
                </html>
            `);
        }

        // Otros métodos HTTP no soportados
        else {
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end(`Aún no estoy preparado para responder al método ${method}`);
        }
    }
// Ruta no existente: Respuesta estándar 404
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found');
    }
});

// El servidor queda escuchando en el puerto definido
server.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
