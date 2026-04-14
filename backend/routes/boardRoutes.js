const express = require('express');
const router = express.Router();
const Board = require('../models/Board');
const List = require('../models/List');
const Card = require('../models/Card');

// GET - Fetch board with all lists and cards
router.get('/:id', async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) {
      return res.status(404).json({ message: 'Board not found' });
    }

    const lists = await List.find({ boardId: board._id }).sort('position');

    const listsWithCards = await Promise.all(
      lists.map(async (list) => {
        const cards = await Card.find({ listId: list._id }).sort('position');
        return {
          ...list.toObject(),
          cards: cards
        };
      })
    );

    res.json({
      ...board.toObject(),
      lists: listsWithCards
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Create a new board with default lists
router.post('/', async (req, res) => {
  try {
    const board = new Board({
      title: req.body.title || 'My Trello Board'
    });
    const savedBoard = await board.save();

    // Create default lists
    const defaultLists = ['To Do', 'In Progress', 'Done'];
    const createdLists = await Promise.all(
      defaultLists.map((title, index) => {
        const list = new List({
          title,
          boardId: savedBoard._id,
          position: index
        });
        return list.save();
      })
    );

    res.status(201).json({
      ...savedBoard.toObject(),
      lists: createdLists.map(list => ({ ...list.toObject(), cards: [] }))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT - Update board title
router.put('/:id', async (req, res) => {
  try {
    const board = await Board.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title },
      { new: true }
    );
    res.json(board);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;