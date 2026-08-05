# Backend API REST - Sistema de Gestión de Incidentes Help Desk

## Descripción

Backend desarrollado para un Sistema de Gestión de Incidentes (Help Desk), utilizando Node.js, Express y MongoDB.

El sistema permite gestionar tickets mediante una API REST realizando las operaciones CRUD:

- Crear tickets.
- Consultar tickets.
- Actualizar tickets.
- Eliminar tickets.

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- GitHub

## Estructura del proyecto

- controllers: contiene la lógica de los tickets.
- models: contiene el modelo Ticket.
- routes: contiene las rutas de la API.
- server.js: archivo principal del servidor.
- .env: configuración del proyecto.

## Endpoints disponibles

GET /api/tickets  
Obtiene todos los tickets.

GET /api/tickets/:id  
Obtiene un ticket por ID.

POST /api/tickets  
Crea un nuevo ticket.

PUT /api/tickets/:id  
Actualiza un ticket.

DELETE /api/tickets/:id  
Elimina un ticket.

## Pruebas

Las pruebas fueron realizadas utilizando Postman verificando las respuestas en formato JSON.

## Autor

Erik Lozado