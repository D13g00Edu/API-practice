Create Database BD_prueba
use BD_prueba

Create table Usuario(
    id_usuario int primary key identity(1,1),
    nombre varchar(50) not null,
    correo varchar(50) not null unique,
    contraseña varchar(50) not null
)