const { Op } = require('sequelize');
const { Ticket, Event, Seat, Ticket_status } = require('../models');
const { validateTicket } = require('../validation/ticket.validation');

// createTicket

exports.createTicket = async (req, res) => {
  const { error } = validateTicket(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const ticket = await Ticket.create(req.body);
    res.status(201).json({ message: 'Ticket created successfully', ticket });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// getTicket

exports.getTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findAll();
    res.status(200).send(ticket);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// getTicketById

exports.getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id, {
      include: [
        { model: Event, as: 'event' },
        { model: Seat, as: 'seat' },
        { model: Ticket_status, as: 'status' },
      ],
    });
    if (!ticket) return res.status(404).send('Ticket not found');
    res.status(200).send(ticket);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// updateTicket

exports.updateTicket = async (req, res) => {
  const { error } = validateTicket(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).send('Ticket not found');
    await ticket.update(req.body);
    res.status(200).send(ticket);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// deleteTicket

exports.deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).send('Ticket not found');

    const ticketData = ticket.toJSON();

    await ticket.destroy();
    res.status(204).send(ticketData);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
