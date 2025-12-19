const express = require('express');
const router = express.Router();

const customer_cartController = require('../controllers/customer_cart.controller');

/**
 * @swagger
 * tags:
 *   - name: Customer_cart
 *     description: Customer_cart management
 */

/**
 * @swagger
 * /api/customer_cart:
 *   post:
 *     summary: Creating new Customer_cart
 *     tags: [Customer_cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: number
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Customer_cart created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/customer_cart', customer_cartController.createCustomer_cart);

/**
 * @swagger
 * /api/customer_cart:
 *   get:
 *     tags: [Customer_cart]
 *     summary: Get all Customer_cart
 *     responses:
 *       200:
 *         description: List of Customer_cart
 *       500:
 *         description: Internal server error
 */

router.get('/customer_cart', customer_cartController.getCustomer_cart);

/**
 * @swagger
 * /api/customer_cart/search:
 *   get:
 *     tags: [Customer_cart]
 *     summary: Search Customer_cart by name or phone
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Customer_cart name or phone
 *     responses:
 *       200:
 *         description: List of Customer_carts matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Internal Server Error
 */

router.get(
  '/customer_cart/search',
  customer_cartController.searchCustomer_cart
);

/**
 * @swagger
 * /api/customer_cart/{id}:
 *   get:
 *     tags: [Customer_cart]
 *     summary: Get Customer_cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer_cart ID
 *     responses:
 *       200:
 *         description: Customer_cart details
 *       404:
 *         description: Customer_cart not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/customer_cart/:id', customer_cartController.getCustomer_cartById);

/**
 * @swagger
 * /api/customer_cart/{id}:
 *   put:
 *     tags: [Customer_cart]
 *     summary: Update Customer_cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer_cart ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: string
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               moth:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer_cart updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Customer_cart not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/customer_cart/:id', customer_cartController.updateCustomer_cart);

/**
 * @swagger
 * /api/customer_cart/{id}:
 *   delete:
 *     tags: [Customer_cart]
 *     summary: Delete Customer_cart by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer_cart ID
 *     responses:
 *       204:
 *         description: Customer_cart deleted
 *       404:
 *         description: Customer_cart not found
 *       500:
 *         description: Internal Server Error
 */

router.delete(
  '/customer_cart/:id',
  customer_cartController.deleteCustomer_cart
);

module.exports = router;
