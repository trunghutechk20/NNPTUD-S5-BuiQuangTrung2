const express = require('express');
const router = express.Router();
const controller = require('../controllers/categoryController');

router.post('/', controller.createCategory);
router.get('/', controller.getCategories);
router.get('/:id', controller.getCategoryById);
router.put('/:id', controller.updateCategory);
router.delete('/:id', controller.softDeleteCategory);

module.exports = router;
