// semana02/ejercicio01/server.js
const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  const { url, method } = req;

  // Sólo aceptamos GET en este ejemplo
  if (method !== 'GET') {
    res.statusCode = 405;
    return res.end('<h1>405 Method Not Allowed</h1><p>Usa GET.</p>');
  }

  if (url === '/' || url === '/home') {
    return res.end(`
      <h1>Página Principal</h1>
      <p>Bienvenido al servidor Node.js del Ejercicio 1.</p>
      <nav>
        <a href="/">Home</a> |
        <a href="/about">About</a> |
        <a href="/contact">Contact</a> |
        <a href="/services">Services</a> |
        <a href="/error">Error 500</a>
      </nav>
    `);
  }

  if (url === '/about') {
    return res.end('<h1>Acerca de</h1><p>Este es un demo de rutas con Node.js.</p>');
  }

  if (url === '/contact') {
    return res.end('<h1>Contacto</h1><p>Escríbenos a contacto@demo.com</p>');
  }

  // Tarea: nueva ruta /services
  if (url === '/services') {
    return res.end(`
      <h1>Servicios</h1>
      <ul>
        <li>Desarrollo Web</li>
        <li>APIs REST</li>
        <li>Integraciones</li>
        <li>Soporte y Mantenimiento</li>
      </ul>
    `);
  }

  // Tarea: ruta que responda 500
  if (url === '/error') {
    res.statusCode = 500;
    return res.end('<h1>500 Error Interno del Servidor</h1><p>Algo salió malxd.</p>');
  }

  // 404 por defecto
  res.statusCode = 404;
  res.end('<h1>404 Not Found</h1><p>La ruta no existe.</p>');
});

server.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
