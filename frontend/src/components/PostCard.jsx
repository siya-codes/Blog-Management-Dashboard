function PostCard({ post, showActions = false, onEdit, onDelete }) {
  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div
      style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        transition: 'box-shadow 0.2s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.15)')}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)')}
    >
      <div style={{ padding: '1.5rem' }}>
        <h2 style={{ color: '#111827', fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>
          {post.title}
        </h2>
        <p style={{ color: '#4B5563', marginBottom: '1rem' }}>{truncateContent(post.content)}</p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.875rem',
            color: '#6B7280',
            marginBottom: '1rem',
          }}
        >
          <span>By {post.author.username}</span>
          <span>{formatDate(post.created_at)}</span>
        </div>
        {showActions && (
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              paddingTop: '1rem',
              borderTop: '1px solid #E5E7EB',
            }}
          >
            <button
              onClick={() => onEdit(post.id)}
              style={{
                flex: 1,
                padding: '0.5rem 1rem',
                backgroundColor: '#2563EB',
                color: 'white',
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1D4ED8')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2563EB')}
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(post.id)}
              style={{
                flex: 1,
                padding: '0.5rem 1rem',
                backgroundColor: '#DC2626',
                color: 'white',
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#B91C1C')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#DC2626')}
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PostCard;
