const express = require('express');
const router = express.Router();
const List = require('../models/List');
const Card = require('../models/Card');

// POST - Create a new list
router.post('/', async (req, res) => {
  try {
    // Find the highest position in this board
    const lastList = await List.findOne({ boardId: req.body.boardId })
      .sort('-position');
    const position = lastList ? lastList.position + 1 : 0;

    const list = new List({
      title: req.body.title,
      boardId: req.body.boardId,
      position: position
    });

    const savedList = await list.save();
    res.status(201).json({ ...savedList.toObject(), cards: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT - Update list title
router.put('/:id', async (req, res) => {
  try {
    const list = await List.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title },
      { new: true }
    );
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE - Delete list and all its cards
router.delete('/:id', async (req, res) => {
  try {
    await Card.deleteMany({ listId: req.params.id });
    await List.findByIdAndDelete(req.params.id);
    res.json({ message: 'List deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT - Reorder lists
router.put('/reorder/batch', async (req, res) => {
  try {
    const { lists } = req.body; // [{ id, position }, ...]

    await Promise.all(
      lists.map(item =>
        List.findByIdAndUpdate(item.id, { position: item.position })
      )
    );

    res.json({ message: 'Lists reordered successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;