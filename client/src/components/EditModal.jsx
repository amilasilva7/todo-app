import { useState, useEffect } from 'react';

export default function EditModal({ todo, isOpen, onClose, onSubmit, isLoading }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (todo && isOpen) {
      setTitle(todo.title);
      setDescription(todo.description || '');
      setError('');
    }
  }, [todo, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    if (title.trim().length > 100) {
      setError('Title cannot exceed 100 characters');
      return;
    }

    if (description.trim().length > 500) {
      setError('Description cannot exceed 500 characters');
      return;
    }

    onSubmit(title.trim(), description.trim() || null);
    // Close modal after successful save
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        padding: '16px',
        overflowY: 'auto'
      }}
      onClick={handleBackdropClick}
      role="presentation"
    >
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
        padding: 'clamp(20px, 5vw, 32px)',
        width: '100%',
        maxWidth: '500px',
        border: 'none',
        my: '16px'
      }}>
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{
            fontSize: 'clamp(18px, 4vw, 22px)',
            fontWeight: '600',
            marginBottom: '6px',
            color: '#1f2937'
          }}>✏️ Edit Task</h2>
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            margin: 0
          }}>Update your task details</p>
        </div>

        {error && (
          <div style={{
            marginBottom: '16px',
            padding: '12px 14px',
            backgroundColor: '#fee2e2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            color: '#991b1b',
            fontSize: '14px'
          }} role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '18px' }}>
            <label htmlFor="edit-title" style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '500',
              color: '#374151',
              fontSize: '14px'
            }}>
              Task Title
            </label>
            <input
              id="edit-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              maxLength="100"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '15px',
                backgroundColor: '#f9fafb',
                boxSizing: 'border-box',
                minHeight: '44px'
              }}
              disabled={isLoading}
              autoFocus
            />
            <p style={{
              fontSize: '12px',
              color: '#9ca3af',
              marginTop: '6px',
              margin: 0
            }}>
              {title.length} of 100 characters
            </p>
          </div>

          <div style={{ marginBottom: '22px' }}>
            <label htmlFor="edit-description" style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '500',
              color: '#374151',
              fontSize: '14px'
            }}>
              Description
            </label>
            <textarea
              id="edit-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Update task description"
              maxLength="500"
              rows="4"
              style={{
                width: '100%',
                padding: '12px 14px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '15px',
                backgroundColor: '#f9fafb',
                fontFamily: 'inherit',
                boxSizing: 'border-box',
                minHeight: '108px',
                resize: 'vertical'
              }}
              disabled={isLoading}
            />
            <p style={{
              fontSize: '12px',
              color: '#9ca3af',
              marginTop: '6px',
              margin: 0
            }}>
              {description.length} of 500 characters
            </p>
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            flexDirection: 'column'
          }}>
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: '#f3f4f6',
                color: '#374151',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '15px',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                minHeight: '44px'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '12px 16px',
                backgroundColor: isLoading ? '#9ca3af' : '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '15px',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                minHeight: '44px'
              }}
            >
              {isLoading ? '⏳ Saving...' : '💾 Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
