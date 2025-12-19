const express = require('express');
const router = express.Router();

const venue_photoController = require('../controllers/venue_photo.controller');

/**
 * @swagger
 * tags:
 *   - name: Venue_photo
 *     description: Venue_photo management
 */

/**
 * @swagger
 * /api/venue_photos:
 *   post:
 *     summary: Creating new venue_photo
 *     tags: [Venue_photo]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venue_id:
 *                 type: number
 *               url:
 *                 type: string
 *     responses:
 *       201:
 *         description: Venue_photo created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/venue_photos', venue_photoController.createVenue_photo);

/**
 * @swagger
 * /api/venue_photos:
 *   get:
 *     tags: [Venue_photo]
 *     summary: Get all Venue_photos
 *     responses:
 *       200:
 *         description: List of Venue_photos
 *       500:
 *         description: Internal server error
 */

router.get('/venue_photos', venue_photoController.getVenue_photo);

/**
 * @swagger
 * /api/venue_photos/{id}:
 *   get:
 *     tags: [Venue_photo]
 *     summary: Get Venue_photo by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue_photo ID
 *     responses:
 *       200:
 *         description: Venue_photo details
 *       404:
 *         description: Venue_photo not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/venue_photos/:id', venue_photoController.getVenue_photById);

/**
 * @swagger
 * /api/venue_photos/{id}:
 *   put:
 *     tags: [Venue_photo]
 *     summary: Update Venue_photo by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue_photo ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venue_id:
 *                 type: number
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: Venue_photo updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Venue_photo not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/venue_photos/:id', venue_photoController.updateVenue_photo);

/**
 * @swagger
 * /api/venue_photos/{id}:
 *   delete:
 *     tags: [Venue_photo]
 *     summary: Delete Venue_photo by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Venue_photo ID
 *     responses:
 *       204:
 *         description: Venue_photo deleted
 *       404:
 *         description: Venue_photo not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/venue_photos/:id', venue_photoController.deleteVenue_photo);

module.exports = router;
