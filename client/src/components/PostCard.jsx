const PostCard = ({ post, isAdmin, onDelete }) => {
  const handleCall = () => {
    window.location.href = `tel:${import.meta.env.VITE_CONTACT_PHONE}`;
  };

  return (
    <div className="post-card">
      {post.media_type === 'video' ? (
        <video
          src={post.media_url}
          controls
          playsInline
          className="post-media"
        />
      ) : (
        <img
          src={post.media_url}
          alt={post.title}
          className="post-media"
          loading="lazy"
        />
      )}

      <div className="post-info">
        <h3 className="post-title">{post.title}</h3>
        {post.description && (
          <p className="post-description">{post.description}</p>
        )}

        {!isAdmin && (
          <button onClick={handleCall} className="call-btn">
            📞 Call to Order
          </button>
        )}

        {isAdmin && (
          <button onClick={onDelete} className="delete-btn">
            🗑 Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default PostCard;