import { useState } from 'react';

export default function TodoForm({ onSubmit, isLoading }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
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

    try {
      await onSubmit(title.trim(), description.trim() || null);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.message || 'Failed to create todo');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      backgroundColor: 'transparent',
      padding: 0,
      borderRadius: 0,
      boxShadow: 'none',
      border: 'none'
    }}>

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

      <div style={{ marginBottom: '18px', marginTop: 0 }}>
        <label htmlFor="task-title" style={{
          display: 'block',
          marginBottom: '8px',
          fontWeight: '500',
          color: '#374151',
          fontSize: '14px'
        }}>
          Task Title
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What's your next move?"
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
          marginTop: '6px'
        }}>{title.length} of 100 characters</p>
      </div>

      <div style={{ marginBottom: '22px' }}>
        <label htmlFor="task-description" style={{
          display: 'block',
          marginBottom: '8px',
          fontWeight: '500',
          color: '#374151',
          fontSize: '14px'
        }}>
          Description
        </label>
        <textarea
          id="task-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Share more details... (optional)"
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
            minHeight: '108px'
          }}
          disabled={isLoading}
        />
        <p style={{
          fontSize: '12px',
          color: '#9ca3af',
          marginTop: '6px'
        }}>{description.length} of 500 characters</p>
      </div>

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
          minHeight: '44px',
          transition: 'background-color 0.2s ease'
        }}
      >
        {isLoading ? '⏳ Creating...' : 'Add Task'}
      </button>
    </form>
  );
}
