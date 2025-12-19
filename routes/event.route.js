const express = require('express');
const router = express.Router();

const eventController = require('../controllers/event.controller');

/**
 * @swagger
 * tags:
 *   - name: Event
 *     description: Event management
 */

/**
 * @swagger
 * /api/event:
 *   post:
 *     summary: Creating new Event
 *     tags: [Event]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: number
 *               human_category_id:
 *                 type: number
 *               venue_id:
 *                 type: number
 *               lang_id:
 *                 type: number
 *               release_date:
 *                 type: string
 *     responses:
 *       201:
 *         description: Event created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/event', eventController.createEvent);

/**
 * @swagger
 * /api/event:
 *   get:
 *     tags: [Event]
 *     summary: Get all Events
 *     responses:
 *       200:
 *         description: List of Events
 *       500:
 *         description: Internal server error
 */

router.get('/event', eventController.getEvent);

/**
 * @swagger
 * /api/event/search:
 *   get:
 *     tags: [Event]
 *     summary: Search Events by name or info
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Event name or info
 *     responses:
 *       200:
 *         description: List of Events matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Internal Server Error
 */

router.get('/event/search', eventController.searchEvent);

/**
 * @swagger
 * /api/event/{id}:
 *   get:
 *     tags: [Event]
 *     summary: Get Event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event ID
 *     responses:
 *       200:
 *         description: Event details
 *       404:
 *         description: Event not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/event/:id', eventController.getEventById);

/**
 * @swagger
 * /api/event/{id}:
 *   put:
 *     tags: [Event]
 *     summary: Update Event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *               finish_time:
 *                 type: string
 *               event_type_id:
 *                 type: number
 *               human_category_id:
 *                 type: number
 *               venue_id:
 *                 type: number
 *               lang_id:
 *                 type: number
 *               release_date:
 *                 type: string
 *     responses:
 *       200:
 *         description: Event updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Event not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/event/:id', eventController.updateEvent);

/**
 * @swagger
 * /api/event/{id}:
 *   delete:
 *     tags: [Event]
 *     summary: Delete Event by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event ID
 *     responses:
 *       204:
 *         description: Event deleted
 *       404:
 *         description: Event not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/event/:id', eventController.deleteEvent);

module.exports = router;
