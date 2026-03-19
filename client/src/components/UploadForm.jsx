import { useState } from 'react';
import api from '../api/axios';

const UploadForm = ({ onUploadSuccess }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    // Client side size check before uploading
    if (selected.size > 15 * 1024 * 1024) {
      setError('File too large. Maximum size is 15MB.');
      return;
    }

    setFile(selected);
    setError('');
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file || !title) {
      setError('Title and file are required.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('media', file);

      await api.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      // Reset form
      setTitle('');
      setDescription('');
      setFile(null);
      setPreview(null);
      onUploadSuccess();

    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-form">
      <h3>Add New Post</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="form-input"
      />

      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="form-textarea"
      />

      <label className="file-label">
        {file ? file.name : 'Choose photo or video'}
        <input
          type="file"
          accept="image/jpeg,image/jpg,image/png,video/mp4"
          onChange={handleFileChange}
          className="file-input-hidden"
        />
      </label>

      {preview && (
        <div className="preview-wrapper">
          {file?.type.startsWith('video/') ? (
            <video src={preview} controls className="preview-media" />
          ) : (
            <img src={preview} alt="preview" className="preview-media" />
          )}
        </div>
      )}

      {error && <p className="error-text">{error}</p>}

      <button
        onClick={handleUpload}
        disabled={loading}
        className="upload-btn"
      >
        {loading ? 'Uploading...' : 'Upload Post'}
      </button>
    </div>
  );
};

export default UploadForm;