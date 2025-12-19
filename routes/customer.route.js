const express = require('express');
const router = express.Router();

const customerController = require('../controllers/customer.controller');

/**
 * @swagger
 * tags:
 *   - name: Customer
 *     description: Customer management
 */

/**
 * @swagger
 * /api/customer:
 *   post:
 *     summary: Creating new Customer
 *     tags: [Customer]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               birth_date:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum:
 *                   - male
 *                   - female
 *               lang_id:
 *                 type: number
 *               hashed_refresh_token:
 *                 type: number
 *     responses:
 *       201:
 *         description: Customer created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/customer', customerController.createCustomer);

/**
 * @swagger
 * /api/customer:
 *   get:
 *     tags: [Customer]
 *     summary: Get all Customers
 *     responses:
 *       200:
 *         description: List of Customers
 *       500:
 *         description: Internal server error
 */

router.get('/customer', customerController.getCustomer);

/**
 * @swagger
 * /api/customer/search:
 *   get:
 *     tags: [Customer]
 *     summary: Search Customer by first_name, last_name or phone
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Customer first_name, last_name or phone
 *     responses:
 *       200:
 *         description: List of Customers matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Internal Server Error
 */

router.get('/customer/search', customerController.searchCustomer);

/**
 * @swagger
 * /api/customer/{id}:
 *   get:
 *     tags: [Customer]
 *     summary: Get Customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     responses:
 *       200:
 *         description: Customer details
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Internal Server Error
 */

router.get('/customer/:id', customerController.getCustomerById);

/**
 * @swagger
 * /api/customer/{id}:
 *   put:
 *     tags: [Customer]
 *     summary: Update Customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               birth_date:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum:
 *                   - male
 *                   - female
 *     responses:
 *       200:
 *         description: Customer updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Internal Server Error
 */

router.put('/customer/:id', customerController.updateCustomer);

/**
 * @swagger
 * /api/customer/{id}:
 *   delete:
 *     tags: [Customer]
 *     summary: Delete Customer by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer ID
 *     responses:
 *       204:
 *         description: Customer deleted
 *       404:
 *         description: Customer not found
 *       500:
 *         description: Internal Server Error
 */

router.delete('/customer/:id', customerController.deleteCustomer);

module.exports = router;
