// semana02/ejercicio02/server.js
const http = require('http');
const fs = require('fs').promises;
const path = require('path');
const Handlebars = require('handlebars');

const PORT = 3001; // uso 3001 para no chocar con el Ejercicio 1

// Helper para index humano (1..n)
Handlebars.registerHelper('inc', function (value) {
  return Number(value) + 1;
});

// Utilidad para renderizar una vista con datos
async function render(viewName, data = {}) {
  const filePath = path.join(__dirname, 'views', `${viewName}.hbs`);
  const templateContent = await fs.readFile(filePath, 'utf8');
  const template = Handlebars.compile(templateContent);
  return template(data);
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  try {
    if (req.method !== 'GET') {
      res.statusCode = 405;
      return res.end('<h1>405 Method Not Allowed</h1>');
    }

    if (req.url === '/' || req.url === '/home') {
      const html = await render('home', {
        title: 'Home | Handlebars + Node',
        message: 'Bienvenido a la demo con Handlebars del Ejercicio 2.'
      });
      return res.end(html);
    }

    if (req.url === '/about') {
      const html = await render('about', {
        curso: 'Desarrollo de Aplicaciones Web Avanzado',
        profesor: 'Edwin William Arévalo Sermeño',
        fecha: new Date().toLocaleDateString('es-PE')
      });
      return res.end(html);
    }

    if (req.url === '/students') {
      // Datos de ejemplo: puedes cambiarlos o cargarlos desde un JSON si deseas
      const base = [
        { nombre: 'Ana', nota: 18 },
        { nombre: 'Luis', nota: 15 },
        { nombre: 'María', nota: 12 },
        { nombre: 'Carlos', nota: 19 },
        { nombre: 'Sofía', nota: 16 }
      ];

      // Marcar destacados (nota > 15) para usar {{#if}}
      const students = base.map(s => ({ ...s, destacado: s.nota > 15 }));

      const html = await render('students', { students });
      return res.end(html);
    }

    // 404 por defecto
    res.statusCode = 404;
    res.end('<h1>404 Not Found</h1>');
  } catch (err) {
    console.error(err);
    res.statusCode = 500;
    res.end('<h1>500 Error Interno del Servidor</h1>');
  }
});

server.listen(PORT, () => {
  console.log(`Servidor Handlebars en http://localhost:${PORT}`);
});
