# Proyecto: API CRUD con Python (FastAPI) y Node.js (Express)

Este repositorio contiene dos backend desmontables y un script de base de datos.

- `backend_python/` ➜ API en FastAPI con SQLite y CRUD de usuarios.
- `backend_nodejs/` ➜ API en Express con rutas básicas y CRUD de usuarios (código parcialmente de ejemplo).
- `BD/Database.sql` ➜ Script SQL para crear la base de datos `BD_prueba` y la tabla `Usuario`.

---

## 🧭 Estructura del proyecto

```
backend_nodejs/
  ├── package.json
  ├── package-lock.json
  └── server.js

backend_python/
  ├── main.py
  ├── models.py
  └── database.db (generado en ejecución)

BD/
  └── Database.sql
```

---

## 🚀 Backend Python (FastAPI)

### 1) Descripción

`backend_python/main.py` implementa un microservicio con CRUD para `users` usando SQLite y Pydantic.

### 2) Requisitos

- Python 3.11+ (recomendado)
- FastAPI
- Uvicorn

### 3) Instalar dependencias

Abrir terminal en `backend_python`:

```bash
pip install fastapi uvicorn pydantic
```

### 4) Ejecutar

```bash
cd backend_python
uvicorn main:app --reload --port 8000
```

### 5) Endpoints

- `GET /users` → lista todos los usuarios.
- `POST /users` → crear usuario con JSON `{ "name": "...", "email": "..." }`.
- `PUT /users/{user_id}` → actualizar.
- `DELETE /users/{user_id}` → borrar.

### 6) Nota

`database.db` se crea automáticamente. Si necesitas reiniciar datos, borra `database.db` y reinicia.

---

## 🚀 Backend Node.js (Express)

### 1) Descripción

`backend_nodejs/server.js` es un ejemplo básico de servidor Express con ruta `/` y CRUD de usuarios (requiere ajuste de conexión SQLite para funcionar).

### 2) Requisitos

- Node.js 18+
- Dependencias definidas en `package.json`.

### 3) Instalar

```bash
cd backend_nodejs
npm install
```

### 4) Ejecutar

```bash
node server.js
```

### 5) Endpoints esperados

- `GET /` → "API funcionando"
- `GET /users`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`

> ⚠️ En `server.js`, la línea `require("cadena de conexion").verbose()` no es una importación real. Cambia a `const sqlite3 = require("sqlite3").verbose();` y crea `const db = new sqlite3.Database("database.db");` antes de usar `db`.

---

## 🗄️ Base de datos

El archivo `BD/Database.sql` contiene SQL para crear:

- Base de datos: `BD_prueba`
- Tabla: `Usuario` con campos `id_usuario`, `nombre`, `correo`, `contraseña`

Este script es de SQL Server (usa `identity`). Para SQLite, usa DDL compatible (INTEGER PRIMARY KEY AUTOINCREMENT).

---

## 🔧 Mejoras recomendadas

1. En FastAPI: manejar errores en CRUD, validar email y encerrar operaciones en try/except.
2. En Node.js: corregir conexión SQLite y usar `db.serialize()`.
3. Agregar tests automatizados (pytest + supertest).
4. Agregar Docker para ambos backends.

---

## 📌 Uso general

1. Ejecuta la API Python con `uvicorn`.
2. Prueba con Postman / curl / Swagger en `http://localhost:8000/docs`.
3. Ejecuta el Node.js para una segunda variante de ejemplo en `http://localhost:3000`.

---

## 👨‍💻 Autor
Repositorio de prueba de APIs CRUD con Python y Node.js.
