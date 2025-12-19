const express = require('express');
const router = express.Router();

const districtController = require('../controllers/district.controller');

/**
 * @swagger
 * tags:
 *   - name: District
 *     description: District management
 */

/**
 * @swagger
 * /api/district:
 *   post:
 *     summary: Creating new District
 *     tags: [District]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               regionId:
 *                 type: number
 *     responses:
 *       201:
 *         description: District created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/district', districtController.createDistrict);

/**
 * @swagger
 * /api/district:
 *   get:
 *     tags: [District]
 *     summary: Get all Districts
 *     responses:
 *       200:
 *         description: List of Districts
 *       500:
 *         description: Internal server error
 */

router.get('/district', districtController.getDistrict);

/**
 * @swagger
 * /api/district/{id}:
 *   get:
 *     tags: [District]
 *     summary: Get District by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: District ID
 *     responses:
 *       200:
 *         description: District details
 *       404:
 *         description: District not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/district/:id', districtController.getDistrictById);

/**
 * @swagger
 * /api/district/{id}:
 *   put:
 *     tags: [District]
 *     summary: Update District by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: District ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               regionId:
 *                 type: number
 *     responses:
 *       200:
 *         description: District updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: District not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/district/:id', districtController.updateDistrict);

/**
 * @swagger
 * /api/district/{id}:
 *   delete:
 *     tags: [District]
 *     summary: Delete District by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: District ID
 *     responses:
 *       204:
 *         description: District deleted
 *       404:
 *         description: District not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/district/:id', districtController.deleteDistrict);

module.exports = router;
