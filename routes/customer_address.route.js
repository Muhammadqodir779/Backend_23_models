const express = require('express');
const router = express.Router();

const customer_addressController = require('../controllers/customer_address.controller');

/**
 * @swagger
 * tags:
 *   - name: Customer_address
 *     description: Customer_address management
 */

/**
 * @swagger
 * /api/customer_address:
 *   post:
 *     summary: Creating new Customer_address
 *     tags: [Customer_address]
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
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: string
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       201:
 *         description: Customer_address created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post(
  '/customer_address',
  customer_addressController.createCustomer_address
);

/**
 * @swagger
 * /api/customer_address:
 *   get:
 *     tags: [Customer_address]
 *     summary: Get all Customer_addresses
 *     responses:
 *       200:
 *         description: List of Customer_addresses
 *       500:
 *         description: Internal server error
 */

router.get('/customer_address', customer_addressController.getCustomer_address);

/**
 * @swagger
 * /api/customer_address/search:
 *   get:
 *     tags: [Customer_address]
 *     summary: Search Customer_address by name, street, flat or house
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Customer_address name, street, flat or house
 *     responses:
 *       200:
 *         description: List of Customer_addresses matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Internal Server Error
 */

router.get(
  '/customer_address/search',
  customer_addressController.searchCustomer_address
);

/**
 * @swagger
 * /api/customer_address/{id}:
 *   get:
 *     tags: [Customer_address]
 *     summary: Get Customer_address by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer_address ID
 *     responses:
 *       200:
 *         description: Customer_address details
 *       404:
 *         description: Customer_address not found
 *       500:
 *         description: Internal Server Error
 */

router.get(
  '/customer_address/:id',
  customer_addressController.getCustomer_addressById
);

/**
 * @swagger
 * /api/customer_address/{id}:
 *   put:
 *     tags: [Customer_address]
 *     summary: Update Customer_address by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer_address ID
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
 *               region_id:
 *                 type: number
 *               district_id:
 *                 type: number
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: string
 *               location:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer_address updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Customer_address not found
 *       500:
 *         description: Internal Server Error
 */

router.put(
  '/customer_address/:id',
  customer_addressController.updateCustomer_address
);

/**
 * @swagger
 * /api/customer_address/{id}:
 *   delete:
 *     tags: [Customer_address]
 *     summary: Delete Customer_address by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer_address ID
 *     responses:
 *       204:
 *         description: Customer_address deleted
 *       404:
 *         description: Customer_address not found
 *       500:
 *         description: Internal Server Error
 */

router.delete(
  '/customer_address/:id',
  customer_addressController.deleteCustomer_address
);

module.exports = router;
