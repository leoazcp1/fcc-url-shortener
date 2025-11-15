const express = require('express');
const cors = require('cors');

const app = express();

// Habilitar CORS para que freeCodeCamp pueda probar tu API
app.use(cors({ optionsSuccessStatus: 200 }));

// Middleware para leer datos de formularios (POST)
app.use(express.urlencoded({ extended: false }));

// Página raíz (solo un mensaje sencillo)
app.get('/', (req, res) => {
  res.send('URL Shortener Microservice');
});

// "Base de datos" en memoria
// Aquí iremos guardando las URLs originales
let urls = [];

// Expresión regular para validar que la URL empieza por http:// o https://
const urlRegex = /^https?:\/\/.+/;

// ----- RUTA PARA CREAR URL CORTA -----
app.post('/api/shorturl', (req, res) => {
  const originalUrl = req.body.url; // el campo "url" del formulario

  // 1) Validar formato de la URL
  if (!urlRegex.test(originalUrl)) {
    return res.json({ error: 'invalid url' });
  }

  // 2) Ver si ya existe en nuestra lista
  let index = urls.indexOf(originalUrl);

  // Si no existe, la agregamos
  if (index === -1) {
    urls.push(originalUrl);
    index = urls.length - 1; // posición donde quedó guardada
  }

  const shortUrl = index + 1; // que empiece en 1

  // 3) Responder con el JSON que pide freeCodeCamp
  res.json({
    original_url: originalUrl,
    short_url: shortUrl
  });
});

// ----- RUTA PARA REDIRIGIR -----
app.get('/api/shorturl/:short', (req, res) => {
  const short = parseInt(req.params.short, 10);

  // Validar número
  if (Number.isNaN(short) || short < 1 || short > urls.length) {
    return res.json({ error: 'No short URL found for given input' });
  }

  const originalUrl = urls[short - 1];

  // Redirigir a la URL original
  res.redirect(originalUrl);
});

// Puerto
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('Servidor escuchando en el puerto ' + port);
});
