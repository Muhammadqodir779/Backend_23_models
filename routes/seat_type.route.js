const express = require('express');
const router = express.Router();

const seat_typeController = require('../controllers/seat_type.controller');

/**
 * @swagger
 * tags:
 *   - name: Seat_type
 *     description: Seat_type management
 */

/**
 * @swagger
 * /api/seat_type:
 *   post:
 *     summary: Creating new seat_type
 *     tags: [Seat_type]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Seat_type created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/seat_type', seat_typeController.createSeat_type);

/**
 * @swagger
 * /api/seat_type:
 *   get:
 *     tags: [Seat_type]
 *     summary: Get all Seat_types
 *     responses:
 *       200:
 *         description: List of Seat_types
 *       500:
 *         description: Internal server error
 */

router.get('/seat_type', seat_typeController.getSeat_type);

/**
 * @swagger
 * /api/seat_type/{id}:
 *   get:
 *     tags: [Seat_type]
 *     summary: Get seat_type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Seat_type ID
 *     responses:
 *       200:
 *         description: Seat_type details
 *       404:
 *         description: Seat_type not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/seat_type/:id', seat_typeController.getSeat_typeById);

/**
 * @swagger
 * /api/seat_type/{id}:
 *   put:
 *     tags: [Seat_type]
 *     summary: Update Seat_type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Seat_type ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Seat_type updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Seat_type not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/seat_type/:id', seat_typeController.updateSeat_type);

/**
 * @swagger
 * /api/seat_type/{id}:
 *   delete:
 *     tags: [Seat_type]
 *     summary: Delete seat_type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Seat_type ID
 *     responses:
 *       204:
 *         description: Seat_type deleted
 *       404:
 *         description: Seat_type not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/seat_type/:id', seat_typeController.deleteSeat_type);

module.exports = router;
