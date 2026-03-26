const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const {
  getAllPosts, getPostBySlug, createPost, updatePost, deletePost,
  addComment, deleteComment
} = require('../controllers/post.controller');

router.get('/', getAllPosts);
router.get('/:slug', getPostBySlug);
router.post('/', auth, createPost);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);
router.post('/:id/comments', auth, addComment);
router.delete('/:id/comments/:commentId', auth, deleteComment);

module.exports = router;
