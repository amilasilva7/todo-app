import { useState, useEffect } from 'react';

export default function ViewModal({ todo, isOpen, onClose, onEdit, onDelete, isLoading }) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [title, setTitle] = useState(todo?.title || '');
  const [description, setDescription] = useState(todo?.description || '');
  const [error, setError] = useState('');

  // Update form data when todo changes
  useEffect(() => {
    if (todo) {
      setTitle(todo.title || '');
      setDescription(todo.description || '');
      setError('');
      setIsEditMode(false);
    }
  }, [todo, isOpen]);

  if (!isOpen || !todo) return null;

  const handleEditClick = () => {
    setIsEditMode(true);
    setError('');
  };

  const handleSaveEdit = (e) => {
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

    onEdit(title.trim(), description.trim() || null);
    // Close the modal after successful update (will happen via parent component success message)
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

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
        border: 'none'
      }}>
        {isEditMode ? (
          <>
            <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <h2 style={{
                  fontSize: 'clamp(18px, 4vw, 22px)',
                  fontWeight: '600',
                  marginBottom: '6px',
                  color: '#1f2937',
                  margin: 0
                }}>Edit task</h2>
                <p style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  margin: 0
                }}>Update your task details anytime</p>
              </div>
              <button
                onClick={onClose}
                disabled={isLoading}
                style={{
                  padding: '8px 12px',
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  border: 'none',
                  fontSize: '20px',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  marginLeft: '16px',
                  minWidth: '32px',
                  minHeight: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: isLoading ? 0.6 : 1
                }}
                aria-label="Close modal"
              >
                ✕
              </button>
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

            <form onSubmit={handleSaveEdit}>
              <div style={{ marginBottom: '18px', marginTop: 0 }}>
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
                  onClick={() => setIsEditMode(false)}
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
                  {isLoading ? '⏳ Updating...' : 'Update Task'}
                </button>
              </div>
            </form>
          </>
        ) : (
          <>
            <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <h2 style={{
                    fontSize: 'clamp(18px, 4vw, 22px)',
                    fontWeight: '600',
                    color: '#1f2937',
                    margin: 0
                  }}>
                    {todo.done && '✅ '}
                    {todo.title}
                  </h2>
                </div>
                <p style={{
                  fontSize: '12px',
                  color: '#9ca3af',
                  margin: 0
                }}>
                  📅 {new Date(todo.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <button
                onClick={onClose}
                disabled={isLoading}
                style={{
                  padding: '8px 12px',
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  border: 'none',
                  fontSize: '20px',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  marginLeft: '16px',
                  minWidth: '32px',
                  minHeight: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: isLoading ? 0.6 : 1
                }}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {todo.description && (
              <div style={{ marginBottom: '24px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '500',
                  color: '#374151',
                  fontSize: '14px'
                }}>
                  Description
                </label>
                <p style={{
                  fontSize: '14px',
                  color: '#6b7280',
                  backgroundColor: '#f9fafb',
                  padding: '12px 14px',
                  borderRadius: '8px',
                  margin: 0,
                  lineHeight: '1.6',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
                  {todo.description}
                </p>
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={handleEditClick}
                disabled={isLoading}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  backgroundColor: '#dbeafe',
                  color: '#0369a1',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  fontSize: '15px',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  minHeight: '44px'
                }}
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete this task?')) {
                    onDelete();
                    onClose();
                  }
                }}
                disabled={isLoading}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  backgroundColor: '#fee2e2',
                  color: '#991b1b',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '600',
                  fontSize: '15px',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  minHeight: '44px'
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
