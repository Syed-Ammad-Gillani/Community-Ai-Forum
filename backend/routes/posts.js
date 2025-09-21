// routes/posts.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Post = require('../models/Post');
const Comment = require('../models/Comment');

// Create post
router.post('/', auth, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    if (!title || !content) return res.status(400).json({ msg: 'Missing fields' });

    const post = new Post({
      title,
      content,
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : []),
      author: req.userId
    });

    await post.save();
    await post.populate('author', 'username');
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'username')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get single post + comments
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('author', 'username');
    if (!post) return res.status(404).json({ msg: 'Post not found' });

    const comments = await Comment.find({ post: post._id }).populate('author', 'username').sort({ createdAt: 1 });
    res.json({ post, comments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Update post
router.put('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: 'Post not found' });
    if (post.author.toString() !== req.userId) return res.status(403).json({ msg: 'Not authorized' });

    const { title, content, tags } = req.body;
    if (title) post.title = title;
    if (content) post.content = content;
    if (tags) post.tags = Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim());

    await post.save();
    await post.populate('author', 'username');
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete post + its comments
router.delete('/:id', auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: 'Post not found' });
    if (post.author.toString() !== req.userId) return res.status(403).json({ msg: 'Not authorized' });

    await Comment.deleteMany({ post: post._id });
    await post.remove();
    res.json({ msg: 'Post deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Vote on post (upvote / downvote / remove)
router.post('/:id/vote', auth, async (req, res) => {
  try {
    const { type } = req.body; // 'upvote' | 'downvote' | 'remove'
    const userId = req.userId;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: 'Post not found' });

    const hasUp = post.upvotes.some(u => u.toString() === userId);
    const hasDown = post.downvotes.some(u => u.toString() === userId);

    if (type === 'upvote') {
      if (hasUp) {
        post.upvotes = post.upvotes.filter(u => u.toString() !== userId);
      } else {
        post.upvotes.push(userId);
        if (hasDown) post.downvotes = post.downvotes.filter(u => u.toString() !== userId);
      }
    } else if (type === 'downvote') {
      if (hasDown) {
        post.downvotes = post.downvotes.filter(u => u.toString() !== userId);
      } else {
        post.downvotes.push(userId);
        if (hasUp) post.upvotes = post.upvotes.filter(u => u.toString() !== userId);
      }
    } else if (type === 'remove') {
      post.upvotes = post.upvotes.filter(u => u.toString() !== userId);
      post.downvotes = post.downvotes.filter(u => u.toString() !== userId);
    } else {
      return res.status(400).json({ msg: 'Invalid vote type' });
    }

    await post.save();
    await post.populate('author', 'username');
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Add comment
router.post('/:id/comments', auth, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ msg: 'Missing content' });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: 'Post not found' });

    const comment = new Comment({
      post: post._id,
      author: req.userId,
      content
    });
    await comment.save();
    await comment.populate('author', 'username');
    res.status(201).json(comment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get comments
router.get('/:id/comments', async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.id }).populate('author', 'username').sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// Delete comment
router.delete('/comments/:commentId', auth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) return res.status(404).json({ msg: 'Comment not found' });
    if (comment.author.toString() !== req.userId) return res.status(403).json({ msg: 'Not authorized' });
    await comment.remove();
    res.json({ msg: 'Comment deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
