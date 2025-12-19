const express = require('express');
const router = express.Router();

const event_typeController = require('../controllers/event_type.controller');

/**
 * @swagger
 * tags:
 *   - name: Event_type
 *     description: Event_type management
 */

/**
 * @swagger
 * /api/event_type:
 *   post:
 *     summary: Creating new Event_type
 *     tags: [Event_type]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               parent_event_type_id:
 *                 type: number
 *     responses:
 *       201:
 *         description: Event_type created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/event_type', event_typeController.createEvent_type);

/**
 * @swagger
 * /api/event_type:
 *   get:
 *     tags: [Event_type]
 *     summary: Get all Event_types
 *     responses:
 *       200:
 *         description: List of Event_types
 *       500:
 *         description: Internal server error
 */

router.get('/event_type', event_typeController.getEvent_type);

/**
 * @swagger
 * /api/event_type/search:
 *   get:
 *     tags: [Event_type]
 *     summary: Search Event_types by name
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Event_type name
 *     responses:
 *       200:
 *         description: List of Event_types matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Internal Server Error
 */

router.get('/event_type/search', event_typeController.searchEvent_type);

/**
 * @swagger
 * /api/event_type/{id}:
 *   get:
 *     tags: [Event_type]
 *     summary: Get Event_type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event_type ID
 *     responses:
 *       200:
 *         description: Event_type details
 *       404:
 *         description: Event_type not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/event_type/:id', event_typeController.getEvent_typeById);

/**
 * @swagger
 * /api/event_type/{id}:
 *   put:
 *     tags: [Event_type]
 *     summary: Update Event_type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event_type ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               parent_event_type_id:
 *                 type: number
 *     responses:
 *       200:
 *         description: Event_type updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Event_type not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/event_type/:id', event_typeController.updateEvent_type);

/**
 * @swagger
 * /api/event_type/{id}:
 *   delete:
 *     tags: [Event_type]
 *     summary: Delete Event_type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event_type ID
 *     responses:
 *       204:
 *         description: Event_type deleted
 *       404:
 *         description: Event_type not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/event_type/:id', event_typeController.deleteEvent_type);

module.exports = router;
