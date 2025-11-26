const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks - Fetch all tasks
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json({
            message: 'Tasks fetched successfully',
            data: tasks
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching tasks',
            error: error.message
        });
    }
});

// GET /api/tasks/:id - Fetch single task by ID
router.get('/:id', async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found',
                data: null
            });
        }

        res.status(200).json({
            message: 'Task retrieved',
            data: task
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving task',
            error: error.message
        });
    }
});

// POST /api/tasks - Create new task
router.post('/', async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        // Validation
        if (!title || !description) {
            return res.status(400).json({
                message: 'Title and description are required',
                data: null
            });
        }

        const task = await Task.create({
            title,
            description,
            priority: priority || 'medium'
        });

        res.status(201).json({
            message: 'Task created',
            data: task
        });
    } catch (error) {
        res.status(400).json({
            message: 'Error creating task',
            error: error.message
        });
    }
});

// PUT /api/tasks/:id - Update task
router.put('/:id', async (req, res) => {
    try {
        const { title, description, priority, status } = req.body;

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, priority, status },
            {
                new: true, // Return updated document
                runValidators: true // Run schema validators
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found',
                data: null
            });
        }

        res.status(200).json({
            message: 'Task updated',
            data: task
        });
    } catch (error) {
        res.status(400).json({
            message: 'Error updating task',
            error: error.message
        });
    }
});

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found',
                data: null
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully',
            data: task
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting task',
            error: error.message
        });
    }
});

module.exports = router;
