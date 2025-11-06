import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { postsAPI } from '../utils/api'

function CreatePost() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const createMutation = useMutation({
    mutationFn: (postData) => postsAPI.create(postData),
    onSuccess: () => {
      navigate('/dashboard')
    },
    onError: (error) => {
      setError(error.response?.data?.detail || 'Failed to create post. Please try again.')
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.')
      return
    }
    createMutation.mutate({ title, content })
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem 1rem'
    }}>
      <div style={{
        maxWidth: '48rem',
        margin: '0 auto',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        padding: '3rem',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        {/* Header with gradient */}
        <div style={{
          background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
          color: 'white',
          padding: '2rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            margin: '0',
            background: 'linear-gradient(45deg, #fff, #e0e7ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Create New Post
          </h1>
          <p style={{
            margin: '0.5rem 0 0 0',
            opacity: 0.9,
            fontSize: '1.1rem'
          }}>
            Share your thoughts with the world
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {error && (
            <div style={{
              background: 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)',
              border: '1px solid #fca5a5',
              color: '#dc2626',
              padding: '1rem 1.5rem',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.95rem',
              fontWeight: '500'
            }}>
              <span style={{ fontSize: '1.2rem' }}>⚠️</span>
              {error}
            </div>
          )}

          {/* Title Input */}
          <div>
            <label htmlFor="title" style={{
              display: 'block',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.75rem',
              paddingLeft: '0.25rem'
            }}>
              Post Title
            </label>
            <input
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: '100%',
                padding: '1rem 1.25rem',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                outline: 'none',
                fontSize: '1rem',
                transition: 'all 0.3s ease',
                background: '#fafafa'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#4f46e5'
                e.target.style.background = 'white'
                e.target.style.boxShadow = '0 0 0 3px rgba(79, 70, 229, 0.1)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb'
                e.target.style.background = '#fafafa'
                e.target.style.boxShadow = 'none'
              }}
              placeholder="Enter a captivating title..."
            />
          </div>

          {/* Content Textarea */}
          <div>
            <label htmlFor="content" style={{
              display: 'block',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.75rem',
              paddingLeft: '0.25rem'
            }}>
              Post Content
            </label>
            <textarea
              id="content"
              required
              rows={14}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{
                width: '100%',
                padding: '1.25rem',
                border: '2px solid #e5e7eb',
                borderRadius: '12px',
                outline: 'none',
                fontSize: '1rem',
                lineHeight: '1.6',
                transition: 'all 0.3s ease',
                background: '#fafafa',
                resize: 'vertical',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#4f46e5'
                e.target.style.background = 'white'
                e.target.style.boxShadow = '0 0 0 3px rgba(79, 70, 229, 0.1)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb'
                e.target.style.background = '#fafafa'
                e.target.style.boxShadow = 'none'
              }}
              placeholder="Write your amazing content here... You can use markdown formatting!"
            />
          </div>

          {/* Character Count */}
          <div style={{
            textAlign: 'right',
            color: '#6b7280',
            fontSize: '0.875rem',
            marginTop: '-1rem'
          }}>
            {content.length} characters
          </div>

          {/* Action Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'flex-end',
            paddingTop: '1rem',
            borderTop: '1px solid #f3f4f6'
          }}>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              style={{
                padding: '0.875rem 2rem',
                background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
                color: '#374151',
                borderRadius: '12px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)'
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createMutation.isPending}
              style={{
                padding: '0.875rem 2.5rem',
                background: createMutation.isPending 
                  ? 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)'
                  : 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
                borderRadius: '12px',
                border: 'none',
                cursor: createMutation.isPending ? 'not-allowed' : 'pointer',
                fontSize: '1rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 6px rgba(16, 185, 129, 0.3)',
                opacity: createMutation.isPending ? 0.7 : 1
              }}
              onMouseOver={(e) => {
                if (!createMutation.isPending) {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)'
                }
              }}
              onMouseOut={(e) => {
                if (!createMutation.isPending) {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = '0 4px 6px rgba(16, 185, 129, 0.3)'
                }
              }}
            >
              {createMutation.isPending ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid transparent',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  Publishing...
                </span>
              ) : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  ✨ Publish Post
                </span>
              )}
            </button>
          </div>
        </form>

        {/* Add spinning animation */}
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    </div>
  )
}

export default CreatePost