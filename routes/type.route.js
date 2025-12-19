const express = require('express');
const router = express.Router();

const typeController = require('../controllers/types.controller');

/**
 * @swagger
 * tags:
 *   - name: Type
 *     description: Type management
 */

/**
 * @swagger
 * /api/types:
 *   post:
 *     summary: Creating new type
 *     tags: [Type]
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
 *         description: type created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/types', typeController.createType);

/**
 * @swagger
 * /api/types:
 *   get:
 *     tags: [Type]
 *     summary: Get all types
 *     responses:
 *       200:
 *         description: List of types
 *       500:
 *         description: Internal server error
 */

router.get('/types', typeController.getType);

/**
 * @swagger
 * /api/types/{id}:
 *   get:
 *     tags: [Type]
 *     summary: Get type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Type ID
 *     responses:
 *       200:
 *         description: Type details
 *       404:
 *         description: type not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/types/:id', typeController.getTypeById);

/**
 * @swagger
 * /api/types/{id}:
 *   put:
 *     tags: [Type]
 *     summary: Update type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Type ID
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
 *         description: Type updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Type not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/types/:id', typeController.updateType);

/**
 * @swagger
 * /api/types/{id}:
 *   delete:
 *     tags: [Type]
 *     summary: Delete type by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Type ID
 *     responses:
 *       204:
 *         description: type deleted
 *       404:
 *         description: types not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/types/:id', typeController.deleteType);

module.exports = router;
