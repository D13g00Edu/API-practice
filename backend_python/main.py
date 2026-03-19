from fastapi import FastAPI
from models import User
import sqlite3


#Cadena de conexion a la base de datos
conn = sqlite3.connect("database.db", check_same_thread=False)
cursor = conn.cursor()

app = FastAPI()

#get all users
@app.get("/users")
def get_users():

    conn.execute("SELECT * FROM users")
    rows= cursor.fetchall()
    users = []
    for row in rows:
        users.append({
            "id": row[0],
            "name": row[1],
            "email": row[2]
        })
    return users

@app.post("/users")
def create_user(user: User):
    conn.execute("INSERT INTO users (name, email) VALUES (?, ?)", (user.name, user.email))
    conn.commit()
    return {"message": "User created successfully"}

@app.put("/users/{user_id}")
def update_user(user_id: int, user: User):
    conn.execute("UPDATE users SET name = ?, email = ? WHERE id = ?", (user.name, user.email, user_id))
    conn.commit()
    return {"message": "User updated successfully"}

@app.delete("/users/{user_id}")
def delete_user(user_id: int):
    conn.execute("DELETE FROM users WHERE id = ?", (user_id,))
    conn.commit()
    return {"message": "User deleted successfully"}