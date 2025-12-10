import TodoItem from './TodoItem';

export default function TodoList({
  todos,
  isLoading,
  onToggle,
  onView,
  error,
}) {
  if (isLoading && todos.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '48px 24px',
        color: '#6b7280'
      }}>
        <p style={{ fontSize: '18px', marginBottom: '8px' }}>⊙</p>
        <p style={{ fontSize: '15px' }}>Preparing your tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        padding: '16px 16px',
        backgroundColor: '#fee2e2',
        border: '1px solid #fecaca',
        borderRadius: '8px',
        color: '#991b1b'
      }} role="alert">
        <p style={{ fontWeight: '600', marginBottom: '6px', fontSize: '14px' }}>⚠️ Oops, something went wrong</p>
        <p style={{ fontSize: '14px' }}>{error}</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '48px 24px',
        backgroundColor: '#f3f4f6',
        borderRadius: '8px'
      }}>
        <p style={{ fontSize: '48px', marginBottom: '12px' }}>🌟</p>
        <p style={{
          fontSize: 'clamp(16px, 4vw, 20px)',
          fontWeight: '600',
          marginBottom: '8px',
          color: '#1f2937'
        }}>You're all set! 🎯</p>
        <p style={{ color: '#6b7280', fontSize: '14px' }}>Ready for your first task? Click the + button above to dive in!</p>
      </div>
    );
  }

  const completedCount = todos.filter((todo) => todo.done).length;
  const pendingCount = todos.length - completedCount;
  const progress = Math.round((completedCount / todos.length) * 100);

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px'
      }}>
        <h3 style={{
          fontSize: 'clamp(16px, 4vw, 18px)',
          fontWeight: '600',
          color: '#1f2937'
        }}>
          ⊡ Your Tasks ({todos.length})
        </h3>
        {pendingCount === 0 && todos.length > 0 && (
          <span style={{
            backgroundColor: '#dbeafe',
            color: '#0c4a6e',
            padding: '6px 12px',
            borderRadius: '6px',
            fontSize: '12px',
            fontWeight: '600'
          }}>
            ★ Finished!
          </span>
        )}
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {todos.map((todo, index) => (
          <li key={todo._id} style={{ marginBottom: index === todos.length - 1 ? '0' : '8px' }}>
            <TodoItem
              todo={todo}
              onToggle={onToggle}
              onView={onView}
              isLoading={isLoading}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
