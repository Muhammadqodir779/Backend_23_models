const express = require('express');
const router = express.Router();

const venue_typesController = require('../controllers/venue_types.controller');

/**
 * @swagger
 * tags:
 *   - name: Venue_types
 *     description: Venue_types management
 */

/**
 * @swagger
 * /api/venue_types:
 *   post:
 *     summary: Creating new venue_type
 *     tags: [Venue_types]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venueId:
 *                 type: number
 *               typesId:
 *                 type: number
 *     responses:
 *       201:
 *         description: venue_type created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/venue_types', venue_typesController.createVenue_types);

/**
 * @swagger
 * /api/venue_types:
 *   get:
 *     tags: [Venue_types]
 *     summary: Get all venue_types
 *     responses:
 *       200:
 *         description: List of venue_types
 *       500:
 *         description: Internal server error
 */

router.get('/venue_types', venue_typesController.getVenue_types);

/**
 * @swagger
 * /api/venue_types/{id}:
 *   get:
 *     tags: [Venue_types]
 *     summary: Get venue_type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue_type ID
 *     responses:
 *       200:
 *         description: Venue_type details
 *       404:
 *         description: venue_type not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/venue_types/:id', venue_typesController.getVenue_typesById);

/**
 * @swagger
 * /api/venue_types/{id}:
 *   delete:
 *     tags: [Venue_types]
 *     summary: Delete venue_type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue_type ID
 *     responses:
 *       204:
 *         description: venue_type deleted
 *       404:
 *         description: venue_type not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/venue_types/:id', venue_typesController.deleteVenue_types);

module.exports = router;
