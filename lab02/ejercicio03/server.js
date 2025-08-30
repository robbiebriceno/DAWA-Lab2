// semana02/ejercicio03/server.js
const http = require('http');

const PORT = 4000;

// Datos en memoria (ejemplo inicial con un estudiante)
let students = [
  {
    id: 1,
    name: "Juan Pérez",
    grade: 20,
    age: 23,
    email: "juan.perez@ejemplo.com",
    phone: "+51 987654321",
    enrollmentNumber: "2025001",
    course: "Diseño y Desarrollo de Software C24",
    year: 3,
    subjects: ["Algoritmos", "Bases de Datos", "Redes"],
    gpa: 3.8,
    status: "Activo",
    admissionDate: "2022-03-01"
  }
];

// Función para enviar JSON
function sendJSON(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(data, null, 2));
}

// Validación mínima para crear estudiante
function validateStudent(student) {
  if (!student.name || !student.email || !student.course || !student.phone) {
    return false;
  }
  return true;
}

const server = http.createServer((req, res) => {
  const { url, method } = req;

  // === CRUD de estudiantes ===
  if (url.startsWith("/api/students")) {
    // GET /api/students → listar todos
    if (url === "/api/students" && method === "GET") {
      return sendJSON(res, 200, students);
    }

    // GET /api/students/:id → obtener uno
    if (url.match(/^\/api\/students\/\d+$/) && method === "GET") {
      const id = parseInt(url.split("/")[3]);
      const student = students.find(s => s.id === id);
      if (!student) return sendJSON(res, 404, { error: "Estudiante no encontrado" });
      return sendJSON(res, 200, student);
    }

    // POST /api/students → crear estudiante
    if (url === "/api/students" && method === "POST") {
      let body = "";
      req.on("data", chunk => { body += chunk.toString(); });
      req.on("end", () => {
        try {
          const newStudent = JSON.parse(body);

          // Validación
          if (!validateStudent(newStudent)) {
            return sendJSON(res, 400, { error: "Faltan campos obligatorios: nombre, email, curso o teléfono." });
          }

          newStudent.id = students.length ? students[students.length - 1].id + 1 : 1;
          students.push(newStudent);
          sendJSON(res, 201, newStudent);
        } catch (err) {
          sendJSON(res, 400, { error: "JSON inválido" });
        }
      });
      return;
    }

    // PUT /api/students/:id → actualizar estudiante
    if (url.match(/^\/api\/students\/\d+$/) && method === "PUT") {
      const id = parseInt(url.split("/")[3]);
      let body = "";
      req.on("data", chunk => { body += chunk.toString(); });
      req.on("end", () => {
        try {
          const updateData = JSON.parse(body);
          let student = students.find(s => s.id === id);
          if (!student) return sendJSON(res, 404, { error: "Estudiante no encontrado" });

          // Actualizar campos
          Object.assign(student, updateData);
          sendJSON(res, 200, student);
        } catch (err) {
          sendJSON(res, 400, { error: "JSON inválido" });
        }
      });
      return;
    }

    // DELETE /api/students/:id → eliminar
    if (url.match(/^\/api\/students\/\d+$/) && method === "DELETE") {
      const id = parseInt(url.split("/")[3]);
      const index = students.findIndex(s => s.id === id);
      if (index === -1) return sendJSON(res, 404, { error: "Estudiante no encontrado" });
      const deleted = students.splice(index, 1);
      return sendJSON(res, 200, deleted[0]);
    }
  }

  // === ENDPOINTS ADICIONALES ===
  // POST /ListByStatus { "status": "Activo" }
  if (url === "/ListByStatus" && method === "POST") {
    let body = "";
    req.on("data", chunk => { body += chunk.toString(); });
    req.on("end", () => {
      try {
        const { status } = JSON.parse(body);
        const filtered = students.filter(s => s.status === status);
        sendJSON(res, 200, filtered);
      } catch (err) {
        sendJSON(res, 400, { error: "JSON inválido" });
      }
    });
    return;
  }

  // POST /ListByGrade { "minGpa": 3.5 }
  if (url === "/ListByGrade" && method === "POST") {
    let body = "";
    req.on("data", chunk => { body += chunk.toString(); });
    req.on("end", () => {
      try {
        const { minGpa } = JSON.parse(body);
        const filtered = students.filter(s => s.gpa >= minGpa);
        sendJSON(res, 200, filtered);
      } catch (err) {
        sendJSON(res, 400, { error: "JSON inválido" });
      }
    });
    return;
  }

  // === Página raíz de prueba ===
  if (url === "/" && method === "GET") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.end(`
      <h1>API REST de Estudiantes</h1>
      <p>Usa <code>/api/students</code> para CRUD.</p>
      <p>POST /ListByStatus {"status": "Activo"}</p>
      <p>POST /ListByGrade {"minGpa": 3.5}</p>
    `);
  }

  // Si no se encontró ruta
  sendJSON(res, 404, { error: "Ruta no encontrada" });
});

server.listen(PORT, () => {
  console.log(`Servidor Estudiantes corriendo en http://localhost:${PORT}`);
});
