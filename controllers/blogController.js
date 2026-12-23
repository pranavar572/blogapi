const Blog = require('../models/Blog');

// Create Blog
const createBlog = async (req, res, next) => {
    try {
        const { title, content } = req.body;

        const blog = await Blog.create({
            title,
            content,
            author: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Blog created successfully',
            data: blog
        });
    } catch (error) {
        next(error);
    }
};

// Get All Blogs
const getAllBlogs = async (req, res, next) => {
    try {
        const blogs = await Blog.find().populate('author', 'name email');

        res.status(200).json({
            success: true,
            message: 'Blogs fetched successfully',
            data: blogs
        });
    } catch (error) {
        next(error);
    }
};

// Update Blog
const updateBlog = async (req, res, next) => {
    try {
        const { title, content } = req.body;

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found',
                data: null
            });
        }

        if (blog.author.toString() !== req.user.id) {
            return res.status(401).json({
                success: false,
                message: 'You are not authorized to update this blog',
                data: null
            });
        }

        blog.title = title || blog.title;
        blog.content = content || blog.content;

        await blog.save();

        res.status(200).json({
            success: true,
            message: 'Blog updated successfully',
            data: blog
        });
    } catch (error) {
        next(error);
    }
};

// Delete Blog
const deleteBlog = async (req, res, next) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found',
                data: null
            });
        }

        if (blog.author.toString() !== req.user.id) {
            return res.status(401).json({
                success: false,
                message: 'You are not authorized to delete this blog',
                data: null
            });
        }

        await blog.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Blog deleted successfully',
            data: null
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createBlog,
    getAllBlogs,
    updateBlog,
    deleteBlog
};