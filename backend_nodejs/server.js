// 1. Importar Express
const express = require("express");
// 2. Crear la app
const app = express();
// 3. Definir el puerto
const PORT = 3000;

// 4. Crear una ruta
app.get("/", (req, res) => {
  res.send("API funcionando");
});

// 5. Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
app.use(express.json());
//crud para una tabla users con id, name y email
// 6. conectar a una base de datos sql lite
const database = require("cadena de conexion").verbose();
// 7. Crear una ruta para obtener todos los usuarios
app.get("/users", (req, res) => {
    db.all("SELECT * FROM users", [], (err, rows) => {
        if (err) {
            res.status(500).json({ message: "Error al obtener usuarios" });
        } else {
            res.json(rows);
        }
    });
});

// 8. Crear una ruta para crear un nuevo usuario
app.post("/users", (req, res) => {
    const { name, email } = req.body;
    db.run("INSERT INTO users (name, email) VALUES (?, ?)", [name, email], function(err) {
        if (err) {
            res.status(500).json({ message: "Error al crear usuario" });
        } else {
            res.status(201).json({ id: this.lastID, name, email });
        }
    });
});
// 9. Crear una ruta para actualizar un usuario
app.put("/users/:id", (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    db.run("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id], function(err) {
        if (err) {
            res.status(500).json({ message: "Error al actualizar usuario" });
        } else {
            if (this.changes === 0) {
                res.status(404).json({ message: "Usuario no encontrado" });
            } else {
                res.status(200).json({ id, name, email });
            }
        }
    });
});
// 10. Crear una ruta para eliminar un usuario
app.delete("/users/:id", (req, res) => {
    const { id } = req.params;
    db.run("DELETE FROM users WHERE id = ?", [id], function(err) {
        if (err) {
            res.status(500).json({ message: "Error al eliminar usuario" });
        } else {
            if (this.changes === 0) {
                res.status(404).json({ message: "Usuario no encontrado" });
            } else {
                res.status(200).json({ message: "Usuario eliminado" });
            }
        }
})
});