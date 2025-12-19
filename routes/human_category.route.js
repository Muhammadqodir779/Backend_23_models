const express = require('express');
const router = express.Router();

const human_categoryController = require('../controllers/human_category.controller');

/**
 * @swagger
 * tags:
 *   - name: Human_category
 *     description: Human_category management
 */

/**
 * @swagger
 * /api/human_category:
 *   post:
 *     summary: Creating new Human_category
 *     tags: [Human_category]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               start_age:
 *                 type: number
 *               finish_age:
 *                 type: number
 *               gender:
 *                 type: string
 *                 enum:
 *                   - male
 *                   - female
 *                 example: male
 *     responses:
 *       201:
 *         description: Human_category created
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post('/human_category', human_categoryController.createHuman_category);

/**
 * @swagger
 * /api/human_category:
 *   get:
 *     tags: [Human_category]
 *     summary: Get all Human_categorys
 *     responses:
 *       200:
 *         description: List of Human_categorys
 *       500:
 *         description: Internal server error
 */

router.get('/human_category', human_categoryController.getHuman_category);

/**
 * @swagger
 * /api/human_category/search:
 *   get:
 *     tags: [Human_category]
 *     summary: Search Human_categorys by name or gender
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query for Human_category name or gender
 *     responses:
 *       200:
 *         description: List of Human_categorys matching the search query
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Internal Server Error
 */

router.get(
  '/human_category/search',
  human_categoryController.searchHuman_category
);

/**
 * @swagger
 * /api/human_category/{id}:
 *   get:
 *     tags: [Human_category]
 *     summary: Get Human_category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Human_category ID
 *     responses:
 *       200:
 *         description: Human_category details
 *       404:
 *         description: Human_category not found
 *       500:
 *         description: Internal Server Error
 */

router.get(
  '/human_category/:id',
  human_categoryController.getHuman_categoryById
);

/**
 * @swagger
 * /api/human_category/{id}:
 *   put:
 *     tags: [Human_category]
 *     summary: Update Human_category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Human_category ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               start_age:
 *                 type: number
 *               finish_age:
 *                 type: number
 *               gender:
 *                 type: string
 *                 enum:
 *                   - male
 *                   - female
 *     responses:
 *       200:
 *         description: Human_category updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Human_category not found
 *       500:
 *         description: Internal Server Error
 */

router.put(
  '/human_category/:id',
  human_categoryController.updateHuman_category
);

/**
 * @swagger
 * /api/human_category/{id}:
 *   delete:
 *     tags: [Human_category]
 *     summary: Delete Human_category by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Human_category ID
 *     responses:
 *       204:
 *         description: Human_category deleted
 *       404:
 *         description: Human_category not found
 *       500:
 *         description: Internal Server Error
 */

router.delete(
  '/human_category/:id',
  human_categoryController.deleteHuman_category
);

module.exports = router;
