const Item = require('../models/item');

// Create item
exports.createItem = async (req, res) => {
  try {
    const { name, description } = req.body;
    const item = new Item({ name, description });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all (not deleted)
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find({ isDelete: { $ne: true } }).sort({ id: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get by id
exports.getItemById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const item = await Item.findOne({ id, isDelete: { $ne: true } });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update item
exports.updateItem = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name, description } = req.body;
    const item = await Item.findOneAndUpdate(
      { id, isDelete: { $ne: true } },
      { $set: { name, description } },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Soft delete item
exports.softDeleteItem = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const item = await Item.findOneAndUpdate(
      { id, isDelete: { $ne: true } },
      { $set: { isDelete: true } },
      { new: true }
    );
    if (!item) return res.status(404).json({ message: 'Item not found or already deleted' });
    res.json({ message: 'Item soft-deleted', item });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
