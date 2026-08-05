const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const ticketRoutes = require("./routes/ticketRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("✅ Base de datos conectada"))
.catch((error) => console.log("❌ Error de conexión:", error));

app.get("/", (req, res) => {
    res.json({
        mensaje: "Bienvenido a la API REST del Sistema de Gestión de Incidentes"
    });
});

app.use("/api/tickets", ticketRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
});