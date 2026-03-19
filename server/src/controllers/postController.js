const pool = require('../config/db');
const { cloudinary } = require('../config/cloudinary');

const MAX_POSTS = 50;

// GET all posts - public
const getPosts = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM posts ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Get posts error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST create post - admin only
const createPost = async (req, res) => {
  try {
    // Check post cap
    const countResult = await pool.query('SELECT COUNT(*) FROM posts');
    const postCount = parseInt(countResult.rows[0].count);

    if (postCount >= MAX_POSTS) {
      // Delete uploaded file from cloudinary since we're rejecting
      if (req.file?.filename) {
        await cloudinary.uploader.destroy(req.file.filename);
      }
      return res.status(400).json({
        message: `Maximum ${MAX_POSTS} posts reached. Delete some posts first.`
      });
    }

    const { title, description } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'No media file uploaded' });
    }

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const isVideo = req.file.mimetype.startsWith('video/');
    const fileSizeMb = req.file.size / (1024 * 1024);

    const result = await pool.query(
      `INSERT INTO posts 
        (title, description, media_url, media_type, cloudinary_public_id, file_size_mb)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        title,
        description || '',
        req.file.path,
        isVideo ? 'video' : 'image',
        req.file.filename,
        fileSizeMb.toFixed(2)
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error('Create post error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE post - admin only
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'SELECT * FROM posts WHERE id = $1',
      [id]
    );

    const post = result.rows[0];

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Delete from cloudinary first
    const resourceType = post.media_type === 'video' ? 'video' : 'image';
    await cloudinary.uploader.destroy(post.cloudinary_public_id, {
      resource_type: resourceType
    });

    // Then delete from database
    await pool.query('DELETE FROM posts WHERE id = $1', [id]);

    res.json({ message: 'Post deleted successfully' });

  } catch (error) {
    console.error('Delete post error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET storage info - admin only
const getStorage = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT COUNT(*) as post_count, COALESCE(SUM(file_size_mb), 0) as used_mb FROM posts'
    );

    const { post_count, used_mb } = result.rows[0];

    res.json({
      postCount: parseInt(post_count),
      maxPosts: MAX_POSTS,
      usedMb: parseFloat(used_mb).toFixed(2),
      totalMb: 750,
      freeMb: (750 - parseFloat(used_mb)).toFixed(2)
    });

  } catch (error) {
    console.error('Storage error:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getPosts, createPost, deletePost, getStorage };