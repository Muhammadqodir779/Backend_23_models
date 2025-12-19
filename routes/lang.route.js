const express = require('express');
const router = express.Router();

const langController = require('../controllers/lang.controller');

/**
 * @swagger
 * tags:
 *   - name: Lang
 *     description: Lang management
 */

/**
 * @swagger
 * /api/langs:
 *   post:
 *     summary: Creating new Lang
 *     tags: [Lang]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               venueId:
 *                 type: number
 *     responses:
 *       201:
 *         description: Lang created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/langs', langController.createLang);

/**
 * @swagger
 * /api/langs:
 *   get:
 *     tags: [Lang]
 *     summary: Get all Langs
 *     responses:
 *       200:
 *         description: List of Langs
 *       500:
 *         description: Internal server error
 */

router.get('/langs', langController.getLang);

/**
 * @swagger
 * /api/langs/{id}:
 *   get:
 *     tags: [Lang]
 *     summary: Get Lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang ID
 *     responses:
 *       200:
 *         description: Lang details
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/langs/:id', langController.getLangById);

/**
 * @swagger
 * /api/langs/{id}:
 *   put:
 *     tags: [Lang]
 *     summary: Update Lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang ID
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
 *         description: Lang updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/langs/:id', langController.updateLang);

/**
 * @swagger
 * /api/langs/{id}:
 *   delete:
 *     tags: [Lang]
 *     summary: Delete Lang by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Lang ID
 *     responses:
 *       204:
 *         description: Lang deleted
 *       404:
 *         description: Lang not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/langs/:id', langController.deleteLang);

module.exports = router;
