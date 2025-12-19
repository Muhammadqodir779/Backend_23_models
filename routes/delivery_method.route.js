const express = require('express');
const router = express.Router();

const delivery_methodController = require('../controllers/delivery_method.controller');

/**
 * @swagger
 * tags:
 *   - name: Delivery
 *     description: Delivery management
 */

/**
 * @swagger
 * /api/delivery_method:
 *   post:
 *     summary: Creating new Delivery
 *     tags: [Delivery]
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
 *         description: Delivery created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post(
  '/delivery_method',
  delivery_methodController.createDelivery_method
);

/**
 * @swagger
 * /api/delivery_method:
 *   get:
 *     tags: [Delivery]
 *     summary: Get all Deliveries
 *     responses:
 *       200:
 *         description: List of Deliveries
 *       500:
 *         description: Internal server error
 */

router.get('/delivery_method', delivery_methodController.getDelivery_method);

/**
 * @swagger
 * /api/delivery_method/{id}:
 *   get:
 *     tags: [Delivery]
 *     summary: Get Delivery by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery ID
 *     responses:
 *       200:
 *         description: Delivery details
 *       404:
 *         description: Delivery not found
 *       500:
 *         description: Internal Server Error
 */

router.get(
  '/delivery_method/:id',
  delivery_methodController.getDelivery_methodById
);

/**
 * @swagger
 * /api/delivery_method/{id}:
 *   put:
 *     tags: [Delivery]
 *     summary: Update Delivery by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery ID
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
 *         description: Delivery updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Delivery not found
 *       500:
 *         description: Internal Server Error
 */

router.put(
  '/delivery_method/:id',
  delivery_methodController.updateDelivery_method
);

/**
 * @swagger
 * /api/delivery_method/{id}:
 *   delete:
 *     tags: [Delivery]
 *     summary: Delete Delivery by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery ID
 *     responses:
 *       204:
 *         description: Delivery deleted
 *       404:
 *         description: Delivery not found
 *       500:
 *         description: Internal Server Error
 */

router.delete(
  '/delivery_method/:id',
  delivery_methodController.deleteDelivery_method
);

module.exports = router;
