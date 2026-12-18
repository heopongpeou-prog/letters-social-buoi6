function PostCard({ post, onLike, onDelete }) {
  console.log("Render PostCard:", post.id);

  return (
    <article className="post-card">
      <div className="post-meta">
        <div>
          <strong>{post.author}</strong>
          {post.topic && <span className="topic-badge">{post.topic}</span>}
        </div>
        <span>{post.time}</span>
      </div>
      <p>{post.content}</p>
      <div className="post-actions">
        <span>{post.likes} lượt thích</span>
        <div className="post-action-buttons">
          <button type="button" onClick={() => onLike(post.id)}>
            Thích
          </button>
          <button
            type="button"
            className="btn-delete"
            onClick={() => onDelete(post.id)}
          >
            Xóa
          </button>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
