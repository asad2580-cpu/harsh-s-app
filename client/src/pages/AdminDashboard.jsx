import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import StorageBar from '../components/StorageBar';
import UploadForm from '../components/UploadForm';
import PostCard from '../components/PostCard';

const AdminDashboard = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [storage, setStorage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/admin');
      return;
    }
    fetchData();
  }, [token]);

  const fetchData = async () => {
    try {
      const [postsRes, storageRes] = await Promise.all([
        api.get('/posts'),
        api.get('/posts/storage')
      ]);
      setPosts(postsRes.data);
      setStorage(storageRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${id}`);
      await fetchData();
    } catch (error) {
      console.error('Delete failed:', error.message);
    }
  };

  if (loading) return (
    <div className="loader-screen">
      <p>Loading dashboard...</p>
    </div>
  );

  return (
    <div className="dashboard">
      <header className="app-header">
        <h1>Admin Dashboard</h1>
        <button onClick={logout} className="logout-btn">Logout</button>
      </header>

      {storage && <StorageBar storage={storage} />}

      <UploadForm onUploadSuccess={fetchData} />

      <div className="posts-grid">
        {posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            isAdmin={true}
            onDelete={() => handleDelete(post.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;