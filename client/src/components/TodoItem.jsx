export default function TodoItem({
  todo,
  onToggle,
  onView,
  isLoading,
}) {
  return (
    <div
      style={{
        border: '1px solid #e5e7eb',
        padding: '12px 14px',
        borderRadius: '8px',
        backgroundColor: todo.done ? '#f9fafb' : '#ffffff',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
        display: 'flex',
        gap: '12px',
        alignItems: 'center'
      }}
    >
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo._id)}
        disabled={isLoading}
        style={{
          cursor: isLoading ? 'not-allowed' : 'pointer',
          width: '20px',
          height: '20px',
          minWidth: '20px',
          flexShrink: 0
        }}
        aria-label={`Mark "${todo.title}" as ${todo.done ? 'incomplete' : 'complete'}`}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          display: 'flex',
          gap: '6px',
          alignItems: 'baseline',
          minWidth: 0
        }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: todo.done ? '500' : '600',
            textDecoration: todo.done ? 'line-through' : 'none',
            color: todo.done ? '#9ca3af' : '#1f2937',
            margin: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            minWidth: 0
          }}>
            {todo.done && '✅ '}
            {todo.title}
          </h3>
          {todo.description && (
            <div className="todo-description-preview" style={{
              fontSize: '13px',
              color: '#9ca3af',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              minWidth: 0,
              display: 'none'
            }}>
              {todo.description}
            </div>
          )}
        </div>
        {todo.description && (
          <div className="todo-description-preview-full" style={{
            fontSize: '13px',
            color: '#9ca3af',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            marginTop: '4px',
            display: 'none'
          }}>
            {todo.description}
          </div>
        )}
      </div>

      <button
        onClick={() => onView(todo)}
        disabled={isLoading}
        style={{
          padding: '8px 12px',
          backgroundColor: '#e0f2fe',
          color: '#0369a1',
          border: 'none',
          borderRadius: '6px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          fontSize: '13px',
          fontWeight: '500',
          minHeight: '36px',
          minWidth: '36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}
        aria-label={`View task "${todo.title}"`}
      >
        👁️
      </button>
    </div>
  );
}
