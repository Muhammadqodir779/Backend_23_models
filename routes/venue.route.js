const express = require('express');
const router = express.Router();

const venueController = require('../controllers/venue.controller');

/**
 * @swagger
 * tags:
 *   - name: Venue
 *     description: Venue management
 */

/**
 * @swagger
 * /api/venue:
 *   post:
 *     summary: Creating new Venue
 *     tags: [Venue]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionId:
 *                 type: number
 *               districtId:
 *                 type: number
 *     responses:
 *       201:
 *         description: Venue created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/venue', venueController.createVenue);

/**
 * @swagger
 * /api/venue:
 *   get:
 *     tags: [Venue]
 *     summary: Get all Venues
 *     responses:
 *       200:
 *         description: List of Venues
 *       500:
 *         description: Internal server error
 */

router.get('/venue', venueController.getVenue);

/**
 * @swagger
 * /api/venue/search:
 *   get:
 *     tags: [Venue]
 *     summary: Search Venues by name or address
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Venue name or address
 *     responses:
 *       200:
 *         description: List of Venues matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Internal Server Error
 */

router.get('/venue/search', venueController.searchVenue);

/**
 * @swagger
 * /api/venue/{id}:
 *   get:
 *     tags: [Venue]
 *     summary: Get Venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue ID
 *     responses:
 *       200:
 *         description: Venue details
 *       404:
 *         description: Venue not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/venue/:id', venueController.getVenueById);

/**
 * @swagger
 * /api/venue/{id}:
 *   put:
 *     tags: [Venue]
 *     summary: Update Venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionId:
 *                 type: number
 *               districtId:
 *                 type: number
 *     responses:
 *       200:
 *         description: Venue updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Venue not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/venue/:id', venueController.updateVenue);

/**
 * @swagger
 * /api/venue/{id}:
 *   delete:
 *     tags: [Venue]
 *     summary: Delete Venue by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue ID
 *     responses:
 *       204:
 *         description: Venue deleted
 *       404:
 *         description: Venue not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/venue/:id', venueController.deleteVenue);

module.exports = router;
