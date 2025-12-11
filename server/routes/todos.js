const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// GET /api/todos - Get all TODOs with pagination
// Query params: ?page=1&limit=10&filter=all|pending|completed
router.get('/', async (req, res) => {
  try {
    // Get pagination parameters from query string
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 10);
    const filter = req.query.filter || 'all'; // all, pending, completed

    // Build filter object
    let filterObj = {};
    if (filter === 'pending') {
      filterObj = { done: false };
    } else if (filter === 'completed') {
      filterObj = { done: true };
    }

    // Get total count for pagination info
    const totalTodos = await Todo.countDocuments(filterObj);
    const totalPages = Math.ceil(totalTodos / limit);

    // Validate page number
    const validPage = Math.min(page, totalPages || 1);
    const skip = (validPage - 1) * limit;

    // Get paginated todos
    const todos = await Todo.find(filterObj)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: todos,
      pagination: {
        currentPage: validPage,
        limit: limit,
        totalTodos: totalTodos,
        totalPages: totalPages
      },
      message: 'TODOs retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving TODOs',
      error: error.message
    });
  }
});

// POST /api/todos - Create a new TODO
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }

    if (!description || description.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Description is required'
      });
    }

    const newTodo = new Todo({
      title: title.trim(),
      description: description ? description.trim() : null,
      done: false
    });

    const savedTodo = await newTodo.save();

    res.status(201).json({
      success: true,
      data: savedTodo,
      message: 'TODO created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating TODO',
      error: error.message
    });
  }
});

// PUT /api/todos/:id - Update a TODO
router.put('/:id', async (req, res) => {
  try {
    const { title, description } = req.body;
    const { id } = req.params;

    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      {
        title: title.trim(),
        description: description ? description.trim() : null
      },
      { new: true, runValidators: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: 'TODO not found'
      });
    }

    res.status(200).json({
      success: true,
      data: updatedTodo,
      message: 'TODO updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating TODO',
      error: error.message
    });
  }
});

// PATCH /api/todos/:id/done - Toggle done status
router.patch('/:id/done', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: 'TODO not found'
      });
    }

    todo.done = !todo.done;
    const updatedTodo = await todo.save();

    res.status(200).json({
      success: true,
      data: updatedTodo,
      message: 'TODO status toggled successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error toggling TODO status',
      error: error.message
    });
  }
});

// DELETE /api/todos/:id - Delete a TODO
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: 'TODO not found'
      });
    }

    res.status(200).json({
      success: true,
      data: deletedTodo,
      message: 'TODO deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting TODO',
      error: error.message
    });
  }
});

module.exports = router;
