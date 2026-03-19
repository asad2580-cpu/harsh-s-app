const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');
const {
  getPosts,
  createPost,
  deletePost,
  getStorage
} = require('../controllers/postController');

router.get('/', getPosts);
router.post('/', protect, upload.single('media'), createPost);
router.delete('/:id', protect, deletePost);
router.get('/storage', protect, getStorage);

module.exports = router;