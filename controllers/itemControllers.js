const Item = require('../models/itemModel');

// READ: GET /api/items
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (error) {
    console.error('GET Error:', error.message);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// CREATE: POST /api/items
exports.createItem = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }
    const newItem = await Item.create({ title, description });
    res.status(201).json(newItem);
  } catch (error) {
    console.error('POST Error:', error.message);
    res.status(400).json({ message: 'Failed to create item', error: error.message });
  }
};

// UPDATE: PUT /api/items/:id
exports.updateItem = async (req, res) => {
  try {
    const { title, description } = req.body;
    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true, runValidators: true }
    );
    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.status(200).json(updatedItem);
  } catch (error) {
    console.error('PUT Error:', error.message);
    res.status(400).json({ message: 'Failed to update item', error: error.message });
  }
};

// DELETE: DELETE /api/items/:id
exports.deleteItem = async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.status(200).json({ message: 'Item deleted successfully', id: req.params.id });
  } catch (error) {
    console.error('DELETE Error:', error.message);
    res.status(500).json({ message: 'Failed to delete item', error: error.message });
  }
};
