const express = require('express');
const router = express.Router();

const ticketController = require('../controllers/ticket.controller');

/**
 * @swagger
 * tags:
 *   - name: Ticket
 *     description: Ticket management
 */

/**
 * @swagger
 * /api/ticket:
 *   post:
 *     summary: Creating new tickets
 *     tags: [Ticket]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event_id:
 *                 type: number
 *               seat_id:
 *                 type: number
 *               price:
 *                 type: string
 *               service_fee:
 *                 type: string
 *               status_id:
 *                 type: number
 *               ticket_type:
 *                 type: number
 *     responses:
 *       201:
 *         description: Ticket created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/ticket', ticketController.createTicket);

/**
 * @swagger
 * /api/ticket:
 *   get:
 *     tags: [Ticket]
 *     summary: Get all Tickets
 *     responses:
 *       200:
 *         description: List of Tickets
 *       500:
 *         description: Internal server error
 */

router.get('/ticket', ticketController.getTicket);

/**
 * @swagger
 * /api/ticket/{id}:
 *   get:
 *     tags: [Ticket]
 *     summary: Get ticket by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket ID
 *     responses:
 *       200:
 *         description: Ticket details
 *       404:
 *         description: Ticket not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/ticket/:id', ticketController.getTicketById);

/**
 * @swagger
 * /api/ticket/{id}:
 *   put:
 *     tags: [Ticket]
 *     summary: Update Ticket by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Seat ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event_id:
 *                 type: number
 *               seat_id:
 *                 type: number
 *               price:
 *                 type: string
 *               service_fee:
 *                 type: string
 *               status_id:
 *                 type: number
 *               ticket_type:
 *                 type: number
 *     responses:
 *       200:
 *         description: Ticket_status updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Ticket_status not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/ticket/:id', ticketController.updateTicket);

/**
 * @swagger
 * /api/ticket/{id}:
 *   delete:
 *     tags: [Ticket]
 *     summary: Delete ticket by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket ID
 *     responses:
 *       204:
 *         description: Ticket deleted
 *       404:
 *         description: Ticket not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/ticket/:id', ticketController.deleteTicket);

module.exports = router;
