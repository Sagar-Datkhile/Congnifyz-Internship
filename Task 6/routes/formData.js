const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const FormData = require('../models/FormData');

// @route   POST /api/forms
// @desc    Create new form data
// @access  Private
router.post('/', auth, [
    body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
    body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters')
], async (req, res) => {
    try {
        // Validate input
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { title, description } = req.body;

        // Create form data
        const formData = await FormData.create({
            title,
            description,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Form data created successfully',
            data: formData
        });
    } catch (error) {
        console.error('Create form error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating form data'
        });
    }
});

// @route   GET /api/forms
// @desc    Get all form data for logged-in user
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const formData = await FormData.find({ user: req.user.id }).sort({ createdAt: -1 });

        res.json({
            success: true,
            count: formData.length,
            data: formData
        });
    } catch (error) {
        console.error('Get forms error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching form data'
        });
    }
});

// @route   GET /api/forms/:id
// @desc    Get specific form data
// @access  Private
router.get('/:id', auth, async (req, res) => {
    try {
        const formData = await FormData.findById(req.params.id);

        if (!formData) {
            return res.status(404).json({
                success: false,
                message: 'Form data not found'
            });
        }

        // Check if user owns this form data
        if (formData.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to access this form data'
            });
        }

        res.json({
            success: true,
            data: formData
        });
    } catch (error) {
        console.error('Get form error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching form data'
        });
    }
});

// @route   DELETE /api/forms/:id
// @desc    Delete form data
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const formData = await FormData.findById(req.params.id);

        if (!formData) {
            return res.status(404).json({
                success: false,
                message: 'Form data not found'
            });
        }

        // Check if user owns this form data
        if (formData.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this form data'
            });
        }

        await FormData.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: 'Form data deleted successfully'
        });
    } catch (error) {
        console.error('Delete form error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting form data'
        });
    }
});

module.exports = router;
