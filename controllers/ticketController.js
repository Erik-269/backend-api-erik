const Ticket = require("../models/Ticket");

// Obtener todos los tickets
const obtenerTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.json(tickets);

  } catch (error) {
    console.log("ERROR REAL AL OBTENER TICKETS:", error);
    res.status(500).json({
      mensaje: "Error al obtener los tickets"
    });
  }
};


// Obtener un ticket por ID
const obtenerTicketPorId = async (req, res) => {
  try {

    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        mensaje: "Ticket no encontrado"
      });
    }

    res.json(ticket);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: "Error al buscar el ticket"
    });
  }
};


// Crear un ticket
const crearTicket = async (req, res) => {
  try {

    const nuevoTicket = new Ticket(req.body);

    await nuevoTicket.save();

    res.status(201).json(nuevoTicket);

  } catch (error) {

    console.log(error);

    res.status(400).json({
      mensaje: "Error al crear el ticket"
    });
  }
};


// Actualizar un ticket
const actualizarTicket = async (req, res) => {
  try {

    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true
      }
    );


    if (!ticket) {

      return res.status(404).json({
        mensaje: "Ticket no encontrado"
      });

    }


    res.json(ticket);


  } catch (error) {

    console.log(error);

    res.status(400).json({
      mensaje: "Error al actualizar el ticket"
    });

  }
};


// Eliminar un ticket
const eliminarTicket = async (req, res) => {

  try {

    const ticket = await Ticket.findByIdAndDelete(req.params.id);


    if (!ticket) {

      return res.status(404).json({
        mensaje: "Ticket no encontrado"
      });

    }


    res.json({
      mensaje: "Ticket eliminado correctamente"
    });


  } catch (error) {

    console.log(error);

    res.status(500).json({
      mensaje: "Error al eliminar el ticket"
    });

  }

};


module.exports = {
  obtenerTickets,
  obtenerTicketPorId,
  crearTicket,
  actualizarTicket,
  eliminarTicket
};