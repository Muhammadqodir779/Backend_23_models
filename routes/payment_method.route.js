const express = require('express');
const router = express.Router();

const payment_methodController = require('../controllers/payment_method.controller');

/**
 * @swagger
 * tags:
 *   - name: Payment
 *     description: Payment management
 */

/**
 * @swagger
 * /api/payment_method:
 *   post:
 *     summary: Creating new Payment
 *     tags: [Payment]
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
 *         description: Payment created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/payment_method', payment_methodController.createPayment_method);

/**
 * @swagger
 * /api/payment_method:
 *   get:
 *     tags: [Payment]
 *     summary: Get all Payments
 *     responses:
 *       200:
 *         description: List of Payments
 *       500:
 *         description: Internal server error
 */

router.get('/payment_method', payment_methodController.getPayment_method);

/**
 * @swagger
 * /api/payment_method/{id}:
 *   get:
 *     tags: [Payment]
 *     summary: Get Payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment ID
 *     responses:
 *       200:
 *         description: Payment details
 *       404:
 *         description: Payment not found
 *       500:
 *         description: Internal Server Error
 */

router.get(
  '/payment_method/:id',
  payment_methodController.getPayment_methodById
);

/**
 * @swagger
 * /api/payment_method/{id}:
 *   put:
 *     tags: [Payment]
 *     summary: Update Payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment ID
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
 *         description: Payment updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Payment not found
 *       500:
 *         description: Internal Server Error
 */

router.put(
  '/payment_method/:id',
  payment_methodController.updatePayment_method
);

/**
 * @swagger
 * /api/payment_method/{id}:
 *   delete:
 *     tags: [Payment]
 *     summary: Delete Payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment ID
 *     responses:
 *       204:
 *         description: Payment deleted
 *       404:
 *         description: Payment not found
 *       500:
 *         description: Internal Server Error
 */

router.delete(
  '/payment_method/:id',
  payment_methodController.deletePayment_method
);

module.exports = router;
