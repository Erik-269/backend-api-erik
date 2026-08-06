# Backend API REST - Sistema de Gestión de Incidentes Help Desk

## Descripción

Backend desarrollado para un Sistema de Gestión de Incidentes (Help Desk) utilizando Node.js, Express y MongoDB.

El sistema permite gestionar tickets mediante una API REST implementando las operaciones CRUD:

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

```
backend-api-erik/
│
├── controllers/
│   └── ticketController.js
├── models/
│   └── Ticket.js
├── routes/
│   └── ticketRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Instalación

1. Clonar el repositorio.
2. Instalar las dependencias:

```bash
npm install
```

3. Configurar el archivo `.env` con la conexión a MongoDB.

4. Ejecutar el servidor:

```bash
npm run dev
```

## Dependencias

- express
- mongoose
- dotenv
- cors
- nodemon

## Endpoints disponibles

### GET /api/tickets
Obtiene todos los tickets.

### GET /api/tickets/:id
Obtiene un ticket por ID.

### POST /api/tickets
Crea un nuevo ticket.

### PUT /api/tickets/:id
Actualiza un ticket existente.

### DELETE /api/tickets/:id
Elimina un ticket.

## Pruebas

Las pruebas de la API fueron realizadas utilizando Postman, verificando correctamente las operaciones GET, GET por ID, POST, PUT y DELETE mediante respuestas en formato JSON.

## Autor

Erik Lozado
