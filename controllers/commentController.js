const Comment = require('../models/Comment');
const Blog = require('../models/Blog');

// Add Comment
const addComment = async (req, res, next) => {
    try {
        const { text } = req.body;

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found',
                data: null
            });
        }

        const comment = await Comment.create({
            text,
            blog: blog._id,
            user: req.user.id
        });

        const result = await comment.populate('user', 'name email');

        res.status(201).json({
            success: true,
            message: 'Comment added successfully',
            data: result
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { addComment };