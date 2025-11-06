import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../utils/api';
import PostCard from '../components/PostCard';

function Dashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['my-posts'],
    queryFn: () => postsAPI.getMyPosts().then((res) => res.data),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => postsAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-posts'] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit-post/${id}`);
  };

  return (
    <div
      style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '2rem 1rem',
        background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
        minHeight: '100vh',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Header */}
      <div
        style={{
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(12px)',
          padding: '1rem 1.5rem',
          borderRadius: '16px',
          border: '1px solid rgba(255,255,255,0.2)',
        }}
      >
        <h1
          style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #fff, #a5b4fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          My Posts
        </h1>
        <button
          onClick={() => navigate('/create-post')}
          style={{
            padding: '10px 20px',
            background: 'linear-gradient(45deg, #4ade80, #16a34a)',
            color: 'white',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '0.95rem',
            transition: 'all 0.3s ease',
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(16,185,129,0.5)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          Create New Post
        </button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <div
            style={{
              color: 'white',
              fontSize: '1.2rem',
              background: 'linear-gradient(45deg, #fff, #c7d2fe)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'pulse 2s infinite',
            }}
          >
            Loading your posts...
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          style={{
            background: 'linear-gradient(135deg, #ef4444, #f87171)',
            color: 'white',
            padding: '1rem',
            borderRadius: '12px',
            marginBottom: '1rem',
            fontSize: '1rem',
            textAlign: 'center',
            animation: 'shake 0.5s ease-in-out',
          }}
        >
          Error loading posts. Please try again.
        </div>
      )}

      {/* No Posts */}
      {posts && posts.length === 0 && (
        <div
          style={{
            textAlign: 'center',
            padding: '2rem 1rem',
            background: 'rgba(0,0,0,0.25)',
            backdropFilter: 'blur(10px)',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.2)',
            margin: '1rem 0',
          }}
        >
          <div style={{ color: '#e0e7ff', fontSize: '1.1rem', marginBottom: '1rem' }}>
            You haven't created any posts yet.
          </div>
          <button
            onClick={() => navigate('/create-post')}
            style={{
              padding: '10px 24px',
              background: 'linear-gradient(45deg, #4ade80, #16a34a)',
              color: 'white',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.95rem',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.boxShadow = '0 6px 15px rgba(16,185,129,0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Create Your First Post
          </button>
        </div>
      )}

      {/* Posts Grid */}
      {posts && posts.length > 0 && (
        <div
          style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          {posts.map((post, index) => (
            <div
              key={post.id}
              style={{
                animation: `slideUp 0.5s ease-out ${index * 0.08}s both`,
              }}
            >
              <PostCard post={post} showActions={true} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
          ))}
        </div>
      )}

      {/* Animations */}
      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.6; }
          }
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-4px); }
            75% { transform: translateX(4px); }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

export default Dashboard;
