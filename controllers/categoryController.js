const Category = require('../models/category');

// Create
exports.createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = new Category({ name });
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isDelete: { $ne: true } }).sort({ id: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get by id
exports.getCategoryById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const category = await Category.findOne({ id, isDelete: { $ne: true } });
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update
exports.updateCategory = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name } = req.body;
    const category = await Category.findOneAndUpdate(
      { id, isDelete: { $ne: true } },
      { $set: { name } },
      { new: true }
    );
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Soft delete
exports.softDeleteCategory = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const category = await Category.findOneAndUpdate(
      { id, isDelete: { $ne: true } },
      { $set: { isDelete: true } },
      { new: true }
    );
    if (!category) return res.status(404).json({ message: 'Category not found or already deleted' });
    res.json({ message: 'Category soft-deleted', category });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
