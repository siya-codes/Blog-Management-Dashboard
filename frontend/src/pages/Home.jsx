import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { postsAPI } from '../utils/api'
import PostCard from '../components/PostCard'

function Home() {
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')

  const { data: posts, isLoading, error } = useQuery({
    queryKey: ['posts', search],
    queryFn: () => postsAPI.getAll(search).then((res) => res.data),
  })

  const handleSearch = (e) => {
    e.preventDefault()
    setSearch(searchInput)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem 1rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(16px)',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: '800',
            background: 'linear-gradient(45deg, #fff, #c7d2fe)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 1rem 0',
            textAlign: 'center'
          }}>
            Blog Posts
          </h1>
          <p style={{
            color: '#e0e7ff',
            fontSize: '1.2rem',
            textAlign: 'center',
            margin: '0 0 2rem 0',
            opacity: 0.9
          }}>
            Discover amazing stories and insights
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch}>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <input
                type="text"
                placeholder="Search posts by title or content..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                style={{
                  flex: '1',
                  minWidth: '250px',
                  padding: '1rem 1.25rem',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  outline: 'none',
                  fontSize: '1rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)'
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)'
                }}
                onBlur={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)'
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '1rem 2rem',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)'
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)'
                }}
              >
                🔍 Search
              </button>
              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setSearchInput('')
                  }}
                  style={{
                    padding: '1rem 1.5rem',
                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)'
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)'
                  }}
                >
                  ✕ Clear
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(12px)',
            borderRadius: '16px',
            padding: '3rem 2rem',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              border: '3px solid rgba(255, 255, 255, 0.3)',
              borderTop: '3px solid #fff',
              borderRadius: '50%',
              margin: '0 auto 1.5rem',
              animation: 'spin 1s linear infinite'
            }}></div>
            <div style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              background: 'linear-gradient(45deg, #fff, #c7d2fe)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '0.5rem'
            }}>
              Loading Posts
            </div>
            <div style={{
              color: '#c7d2fe',
              fontSize: '0.95rem'
            }}>
              Discovering amazing content for you...
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.9) 0%, rgba(220, 38, 38, 0.8) 100%)',
            color: 'white',
            padding: '2rem',
            borderRadius: '16px',
            marginBottom: '2rem',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <div style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              marginBottom: '0.5rem'
            }}>
              Failed to Load Posts
            </div>
            <div style={{
              fontSize: '1rem',
              opacity: 0.9
            }}>
              Please check your connection and try again.
            </div>
          </div>
        )}

        {/* Empty State */}
        {posts && posts.length === 0 && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(16px)',
            borderRadius: '20px',
            padding: '4rem 2rem',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.15)'
          }}>
            <div style={{
              fontSize: '4rem',
              marginBottom: '1.5rem',
              opacity: 0.8
            }}>
              📭
            </div>
            <div style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              background: 'linear-gradient(45deg, #fff, #c7d2fe)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem'
            }}>
              No Posts Found
            </div>
            <div style={{
              color: '#c7d2fe',
              fontSize: '1.1rem'
            }}>
              {search ? 'Try adjusting your search terms.' : 'Be the first to create a post!'}
            </div>
          </div>
        )}

        {/* Posts Grid */}
        {posts && posts.length > 0 && (
          <div>
            <div style={{
              color: '#e0e7ff',
              fontSize: '1.1rem',
              marginBottom: '1.5rem',
              padding: '0 0.5rem'
            }}>
              Found {posts.length} post{posts.length !== 1 ? 's' : ''}
              {search && ` for "${search}"`}
            </div>
            <div style={{
              display: 'grid',
              gap: '1.5rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))'
            }}>
              {posts.map((post, index) => (
                <div
                  key={post.id}
                  style={{
                    animation: `slideUp 0.5s ease-out ${index * 0.1}s both`
                  }}
                >
                  <PostCard
                    post={post}
                    showActions={false}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  )
}

export default Home