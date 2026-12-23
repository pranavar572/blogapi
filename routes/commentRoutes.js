const express = require('express');
const router = express.Router();

const { addComment } = require('../controllers/commentController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/:id/comments', authMiddleware, addComment);

module.exports = router;