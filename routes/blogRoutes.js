const express = require('express');
const router = express.Router();

const {
    createBlog,
    getAllBlogs,
    updateBlog,
    deleteBlog
} = require('../controllers/blogController');

const authMiddleware = require('../middleware/authMiddleware');

// Get all blogs
router.get('/', getAllBlogs);

// Create blog
router.post('/', authMiddleware, createBlog);

// Update blog
router.put('/:id', authMiddleware, updateBlog);

// Delete blog
router.delete('/:id', authMiddleware, deleteBlog);

module.exports = router;