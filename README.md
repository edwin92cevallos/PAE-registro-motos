**Instituto Tecnológico Universitario Rumiñahui**
**Desarrollo de Software - Programación Web**
**Autor** Edwin Paúl Cevallos Usuay

# Registro de Motos

Aplicación web funcional mediante la integración de React para la construcción de interfaces de usuario y Laravel con PHP para la lógica del servidor, aplicando buenas prácticas de desarrollo, conexión a bases de datos, procesamiento de información y validación de formularios.

## Stack Tecnológico

* **Backend:** PHP / Laravel 13
* **Frontend:** React, Vite, Axios
* **Estilos:** Bootstrap 5.3.9 y CSS personalizado
* **Base de datos:** MySQL

## Características Principales

* **Gestión CRUD completa:** Creación, lectura en orden de llegada, edición y eliminación con confirmación en pantalla.
* **Validación integral:** Reglas sincronizadas entre frontend y backend para **Marca** (solo letras y espacios, máx. 50 caracteres), **Categoría** (8 categorías predefinidas), **Nombre** (máx. 100 caracteres) y **Cilindraje CC** (entero entre 50 y 9999).
* **Diseño responsivo:** Formulario ergonométrico de una columna con ancho máximo de `640px` en escritorio, tabla adaptable (`table-responsive`) y botones con códigos de color estandarizados.
* **Localización:** Interfaz, validaciones y mensajes completamente.

## Requisitos Previos

* PHP >= 8.2 y Composer
* Node.js y npm
* Servidor MySQL activo (XAMPP)

## Despliegue Local
**composer run dev** Comando para inicializar el servidor.
