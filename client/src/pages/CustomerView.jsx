import { useEffect, useState } from 'react';
import api from '../api/axios';
import PostCard from '../components/PostCard';

const CustomerView = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get('/posts');
        setPosts(res.data);
      } catch (error) {
        console.error('Failed to fetch posts:', error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return (
    <div className="loader-screen">
      <p>Loading catalogue...</p>
    </div>
  );

  return (
    <div className="customer-view">
      <header className="app-header">
        <h1>Our Catalogue</h1>
      </header>

      {posts.length === 0 ? (
        <div className="empty-state">
          <p>No items in catalogue yet.</p>
        </div>
      ) : (
        <div className="posts-grid">
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerView;