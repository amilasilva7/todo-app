import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import EditModal from './components/EditModal';
import ViewModal from './components/ViewModal';
import api from './services/api';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('pending');
  const [viewingTodo, setViewingTodo] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [paginationData, setPaginationData] = useState({
    totalTodos: 0,
    totalPages: 0,
    limit: 10
  });
  const [totalPendingCount, setTotalPendingCount] = useState(0);
  const [totalCompletedCount, setTotalCompletedCount] = useState(0);
  const ITEMS_PER_PAGE = 10;

  useEffect(() => {
    fetchTodos();
  }, [currentPage, activeFilter]);

  // Fetch total counts on initial load
  useEffect(() => {
    const fetchTotalCounts = async () => {
      try {
        const pendingResponse = await api.getTodos(1, 1, 'pending');
        const completedResponse = await api.getTodos(1, 1, 'completed');
        setTotalPendingCount(pendingResponse.pagination?.totalTodos || 0);
        setTotalCompletedCount(completedResponse.pagination?.totalTodos || 0);
      } catch (err) {
        console.error('Failed to fetch total counts:', err);
      }
    };
    fetchTotalCounts();
  }, []);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const fetchTodos = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await api.getTodos(currentPage, ITEMS_PER_PAGE, activeFilter);
      setTodos(response.todos);
      setPaginationData(response.pagination || {
        totalTodos: 0,
        totalPages: 0,
        limit: ITEMS_PER_PAGE
      });
    } catch (err) {
      setError('Failed to load todos. Please try again.');
      console.error('Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTodo = async (title, description) => {
    setIsLoading(true);
    try {
      const newTodo = await api.createTodo(title, description);
      setTodos([newTodo, ...todos]);
      setSuccessMessage('Task created successfully! ✓');
    } catch (err) {
      setError('Failed to create todo. Please try again.');
      console.error('Create error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleDone = async (id) => {
    setIsLoading(true);
    try {
      const updatedTodo = await api.toggleTodoDone(id);
      const message = updatedTodo.done ? 'Task completed! ✅' : 'Task marked as pending';
      setSuccessMessage(message);

      // Refetch todos to update the current filter view
      await fetchTodos();

      // Also update total counts
      const pendingResponse = await api.getTodos(1, 1, 'pending');
      const completedResponse = await api.getTodos(1, 1, 'completed');
      setTotalPendingCount(pendingResponse.pagination?.totalTodos || 0);
      setTotalCompletedCount(completedResponse.pagination?.totalTodos || 0);
    } catch (err) {
      setError('Failed to update todo status.');
      console.error('Toggle error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (title, description) => {
    if (!editingTodo) return;
    setEditLoading(true);
    try {
      const updatedTodo = await api.updateTodo(
        editingTodo._id,
        title,
        description
      );
      setTodos(todos.map((todo) => (todo._id === editingTodo._id ? updatedTodo : todo)));
      setIsEditModalOpen(false);
      setEditingTodo(null);
      setSuccessMessage('Task updated successfully! ✏️');
    } catch (err) {
      setError('Failed to update todo. Please try again.');
      console.error('Update error:', err);
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteTodo = async (id) => {
    if (!confirm('Are you sure you want to delete this todo?')) {
      return;
    }
    setIsLoading(true);
    try {
      await api.deleteTodo(id);
      setTodos(todos.filter((todo) => todo._id !== id));
      setSuccessMessage('Task deleted successfully! 🗑️');
    } catch (err) {
      setError('Failed to delete todo. Please try again.');
      console.error('Delete error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
    setEditingTodo(null);
  };

  const handleViewTodo = (todo) => {
    setViewingTodo(todo);
    setIsViewModalOpen(true);
  };

  const handleCloseViewModal = () => {
    setIsViewModalOpen(false);
    setViewingTodo(null);
  };

  const handleEditFromView = async (title, description) => {
    if (!viewingTodo) return;
    setIsLoading(true);
    try {
      const updatedTodo = await api.updateTodo(
        viewingTodo._id,
        title,
        description
      );
      setTodos(todos.map((todo) => (todo._id === viewingTodo._id ? updatedTodo : todo)));
      setViewingTodo(updatedTodo);
      setSuccessMessage('Task updated successfully! ✏️');
    } catch (err) {
      setError('Failed to update todo. Please try again.');
      console.error('Update error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteFromView = async () => {
    if (!viewingTodo) return;
    setIsLoading(true);
    try {
      await api.deleteTodo(viewingTodo._id);
      setTodos(todos.filter((todo) => todo._id !== viewingTodo._id));
      setSuccessMessage('Task deleted successfully! 🗑️');
    } catch (err) {
      setError('Failed to delete todo. Please try again.');
      console.error('Delete error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Note: Backend now handles filtering and pagination
  // todos contains only the current page items
  // paginationData contains total counts from backend
  const totalPages = paginationData.totalPages || 0;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Success/Error Messages - Fixed at Top */}
      {successMessage && (
        <div style={{
          position: 'fixed',
          top: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          maxWidth: '500px',
          width: 'calc(100% - 32px)',
          padding: '16px 16px',
          backgroundColor: '#dcfce7',
          border: '2px solid #22c55e',
          borderRadius: '12px',
          color: '#166534',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 100,
          boxShadow: '0 4px 12px rgba(34, 197, 94, 0.2)'
        }} role="status">
          <span style={{ fontSize: '20px' }}>→</span>
          <span style={{ flex: 1, fontWeight: '500' }}>{successMessage}</span>
          <button
            onClick={() => setSuccessMessage('')}
            style={{
              background: 'none',
              border: 'none',
              color: '#166534',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '0',
              flexShrink: 0
            }}
            aria-label="Dismiss"
          >
            ✕
          </button>
        </div>
      )}

      {error && (
        <div style={{
          position: 'fixed',
          top: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          maxWidth: '500px',
          width: 'calc(100% - 32px)',
          padding: '16px 16px',
          backgroundColor: '#fee2e2',
          border: '2px solid #ef4444',
          borderRadius: '12px',
          color: '#7f1d1d',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          zIndex: 100,
          boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)'
        }} role="alert">
          <span style={{ fontSize: '20px' }}>🚨</span>
          <span style={{ flex: 1, fontWeight: '500' }}>{error}</span>
          <button
            onClick={() => setError('')}
            style={{
              background: 'none',
              border: 'none',
              color: '#7f1d1d',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '0',
              flexShrink: 0
            }}
            aria-label="Dismiss"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
        color: 'white',
        padding: '24px 16px',
        boxShadow: '0 4px 20px rgba(37, 99, 235, 0.3)',
        marginBottom: '24px'
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <h1 style={{
              fontSize: 'clamp(24px, 5vw, 36px)',
              fontWeight: 'bold',
              marginBottom: '8px',
              margin: '0 0 8px 0'
            }}>
              TaskFlow
            </h1>
            <p style={{
              fontSize: 'clamp(12px, 3vw, 16px)',
              opacity: 0.9,
              letterSpacing: '0.5px',
              margin: 0
            }}>
              Your daily wins start here...
            </p>
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              border: '2px solid white',
              color: 'white',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              fontSize: '24px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: '50px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
            aria-label="Create new task"
          >
            +
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{
        flex: 1,
        maxWidth: '900px',
        width: '100%',
        margin: '0 auto',
        padding: '0 16px 24px',
        alignSelf: 'center'
      }}>

        {/* Progress & Filter Tabs */}
        {(totalPendingCount > 0 || totalCompletedCount > 0) && (
          <div>
            {/* Progress Section - Top */}
            <div style={{
              borderBottom: '2px solid #e5e7eb',
              paddingBottom: '24px',
              marginBottom: '24px'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '16px',
                gap: '16px'
              }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '8px',
                    marginBottom: '6px'
                  }}>
                    <span style={{
                      fontSize: '32px',
                      fontWeight: '700',
                      color: (totalCompletedCount > 0 && totalPendingCount + totalCompletedCount > 0)
                        ? (Math.round((totalCompletedCount / (totalPendingCount + totalCompletedCount)) * 100) >= 75 ? '#ff7f50' : Math.round((totalCompletedCount / (totalPendingCount + totalCompletedCount)) * 100) >= 50 ? '#fbbf24' : '#6b7280')
                        : '#6b7280',
                      lineHeight: '1'
                    }}>
                      {totalPendingCount + totalCompletedCount > 0 ? Math.round((totalCompletedCount / (totalPendingCount + totalCompletedCount)) * 100) : 0}%
                    </span>
                    <span style={{
                      fontSize: '13px',
                      fontWeight: '500',
                      color: '#9ca3af',
                      marginTop: '4px'
                    }}>
                      Complete
                    </span>
                  </div>
                  <span style={{
                    fontSize: '13px',
                    fontWeight: '500',
                    color: '#6b7280',
                    lineHeight: '1.4'
                  }}>
                    {totalCompletedCount === (totalPendingCount + totalCompletedCount) && (totalPendingCount + totalCompletedCount) > 0
                      ? '★ Amazing! All tasks done!'
                      : Math.round((totalCompletedCount / (totalPendingCount + totalCompletedCount)) * 100) >= 75
                      ? `🏆 Almost there! ${totalCompletedCount} done, just ${totalPendingCount} to go! 💪`
                      : Math.round((totalCompletedCount / (totalPendingCount + totalCompletedCount)) * 100) >= 50
                      ? `🚀 Halfway there! ${totalCompletedCount} crushed, ${totalPendingCount} remaining! 🔥`
                      : Math.round((totalCompletedCount / (totalPendingCount + totalCompletedCount)) * 100) >= 25
                      ? `💡 Great start! ${totalCompletedCount} completed, ${totalPendingCount} left! 💪`
                      : `🌱 Just getting started! ${totalCompletedCount} done, ${totalPendingCount} to conquer! `}
                  </span>
                </div>
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#e5e7eb',
                borderRadius: '4px',
                overflow: 'hidden',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}>
                <div
                  style={{
                    height: '100%',
                    background: 'linear-gradient(to right, #ff7f50, #14b8a6, #fbbf24)',
                    width: `${totalPendingCount + totalCompletedCount > 0 ? Math.round((totalCompletedCount / (totalPendingCount + totalCompletedCount)) * 100) : 0}%`,
                    transition: 'width 0.3s ease',
                    boxShadow: (totalPendingCount + totalCompletedCount > 0 ? Math.round((totalCompletedCount / (totalPendingCount + totalCompletedCount)) * 100) : 0) > 0 ? '0 0 10px rgba(251, 191, 36, 0.4)' : 'none'
                  }}
                ></div>
              </div>
            </div>

            {/* Filter Tabs - Below Progress */}
            <div style={{
              display: 'flex',
              gap: 'clamp(6px, 2vw, 12px)',
              marginBottom: '24px',
              paddingBottom: '0',
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
              scrollBehavior: 'smooth'
            }}>
              <button
                onClick={() => {
                  setActiveFilter('pending');
                  setCurrentPage(1);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: 'clamp(8px, 1.5vw, 10px) clamp(12px, 3vw, 18px)',
                  backgroundColor: 'transparent',
                  color: activeFilter === 'pending' ? '#ff7f50' : '#6b7280',
                  border: 'none',
                  borderBottom: activeFilter === 'pending' ? '3px solid #ff7f50' : '3px solid transparent',
                  fontWeight: activeFilter === 'pending' ? '600' : '500',
                  fontSize: 'clamp(12px, 2.5vw, 14px)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  if (activeFilter !== 'pending') {
                    e.currentTarget.style.color = '#ff7f50';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeFilter !== 'pending') {
                    e.currentTarget.style.color = '#6b7280';
                  }
                }}
              >
                <span style={{
                  width: 'clamp(4px, 1vw, 6px)',
                  height: 'clamp(4px, 1vw, 6px)',
                  borderRadius: '50%',
                  backgroundColor: '#ff7f50',
                  display: 'inline-block',
                  flexShrink: 0
                }}></span>
                Pending ({totalPendingCount})
              </button>
              <button
                onClick={() => {
                  setActiveFilter('completed');
                  setCurrentPage(1);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: 'clamp(8px, 1.5vw, 10px) clamp(12px, 3vw, 18px)',
                  backgroundColor: 'transparent',
                  color: activeFilter === 'completed' ? '#14b8a6' : '#6b7280',
                  border: 'none',
                  borderBottom: activeFilter === 'completed' ? '3px solid #14b8a6' : '3px solid transparent',
                  fontWeight: activeFilter === 'completed' ? '600' : '500',
                  fontSize: 'clamp(12px, 2.5vw, 14px)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  if (activeFilter !== 'completed') {
                    e.currentTarget.style.color = '#14b8a6';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeFilter !== 'completed') {
                    e.currentTarget.style.color = '#6b7280';
                  }
                }}
              >
                <span style={{
                  width: 'clamp(4px, 1vw, 6px)',
                  height: 'clamp(4px, 1vw, 6px)',
                  borderRadius: '50%',
                  backgroundColor: '#14b8a6',
                  display: 'inline-block',
                  flexShrink: 0
                }}></span>
                Completed ({totalCompletedCount})
              </button>
              <button
                onClick={() => {
                  setActiveFilter('all');
                  setCurrentPage(1);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: 'clamp(8px, 1.5vw, 10px) clamp(12px, 3vw, 18px)',
                  backgroundColor: 'transparent',
                  color: activeFilter === 'all' ? '#8b5cf6' : '#6b7280',
                  border: 'none',
                  borderBottom: activeFilter === 'all' ? '3px solid #8b5cf6' : '3px solid transparent',
                  fontWeight: activeFilter === 'all' ? '600' : '500',
                  fontSize: 'clamp(12px, 2.5vw, 14px)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  if (activeFilter !== 'all') {
                    e.currentTarget.style.color = '#8b5cf6';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeFilter !== 'all') {
                    e.currentTarget.style.color = '#6b7280';
                  }
                }}
              >
                <span style={{
                  width: 'clamp(4px, 1vw, 6px)',
                  height: 'clamp(4px, 1vw, 6px)',
                  borderRadius: '50%',
                  backgroundColor: '#8b5cf6',
                  display: 'inline-block',
                  flexShrink: 0
                }}></span>
                All ({totalPendingCount + totalCompletedCount})
              </button>
            </div>
          </div>
        )}

        {/* Todo List */}
        <div>
          <TodoList
            todos={todos}
            isLoading={isLoading}
            onToggle={handleToggleDone}
            onView={handleViewTodo}
            error={error}
          />

          {/* Pagination Controls */}
          {totalPages > 1 && (() => {
            // Determine max visible pages based on screen size
            let maxVisiblePages = 5; // Desktop default
            if (typeof window !== 'undefined') {
              const screenWidth = window.innerWidth;
              if (screenWidth < 480) {
                maxVisiblePages = 2; // Very small screens (iPhone SE)
              } else if (screenWidth < 768) {
                maxVisiblePages = 3; // Small screens (tablets)
              }
            }

            // Calculate page range to show
            let startPage = 1;
            let endPage = Math.min(totalPages, maxVisiblePages);

            // For pages beyond the initial set, apply smart centering
            if (totalPages > maxVisiblePages && currentPage > Math.ceil(maxVisiblePages / 2)) {
              const halfVisible = Math.floor(maxVisiblePages / 2);
              startPage = Math.max(1, currentPage - halfVisible);
              endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

              // Adjust if we're near the end
              if (endPage - startPage + 1 < maxVisiblePages) {
                startPage = Math.max(1, endPage - maxVisiblePages + 1);
              }
            }

            const visiblePages = Array.from(
              { length: endPage - startPage + 1 },
              (_, i) => startPage + i
            );

            return (
              <div style={{
                marginTop: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 'clamp(4px, 1.5vw, 12px)',
                  width: '100%',
                  minHeight: '44px'
                }}>
                {/* Previous Button - Fixed Left */}
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  style={{
                    padding: 'clamp(8px, 1.5vw, 12px) clamp(12px, 2vw, 16px)',
                    backgroundColor: currentPage === 1 ? '#f3f4f6' : '#2563eb',
                    color: currentPage === 1 ? '#9ca3af' : 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '600',
                    fontSize: 'clamp(12px, 2vw, 14px)',
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    minHeight: '36px',
                    minWidth: '60px',
                    transition: 'all 0.2s ease',
                    opacity: currentPage === 1 ? 0.6 : 1,
                    flexShrink: 0
                  }}
                >
                  ← Prev
                </button>

                {/* Center Content - Page Numbers */}
                <div style={{
                  display: 'flex',
                  gap: 'clamp(4px, 1.5vw, 12px)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  flex: 1
                }}>
                {/* First page and ellipsis if needed */}
                {startPage > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentPage(1)}
                      style={{
                        padding: 'clamp(6px, 1vw, 10px) clamp(8px, 1.5vw, 12px)',
                        backgroundColor: '#f3f4f6',
                        color: '#6b7280',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: '500',
                        fontSize: 'clamp(12px, 2vw, 14px)',
                        cursor: 'pointer',
                        minWidth: '32px',
                        minHeight: '32px',
                        transition: 'all 0.2s ease',
                        flexShrink: 0
                      }}
                    >
                      1
                    </button>
                    {startPage > 2 && (
                      <span style={{
                        color: '#9ca3af',
                        fontWeight: '500',
                        padding: '0 4px',
                        fontSize: 'clamp(12px, 2vw, 14px)',
                        flexShrink: 0
                      }}>
                        ...
                      </span>
                    )}
                  </>
                )}

                {/* Page Numbers */}
                {visiblePages.map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    style={{
                      padding: 'clamp(6px, 1vw, 10px) clamp(8px, 1.5vw, 12px)',
                      backgroundColor: currentPage === page ? '#2563eb' : '#f3f4f6',
                      color: currentPage === page ? 'white' : '#6b7280',
                      border: currentPage === page ? '2px solid #1e40af' : '1px solid #e5e7eb',
                      borderRadius: '6px',
                      fontWeight: currentPage === page ? '700' : '500',
                      fontSize: 'clamp(12px, 2vw, 14px)',
                      cursor: 'pointer',
                      minWidth: '32px',
                      minHeight: '32px',
                      transition: 'all 0.2s ease',
                      boxShadow: currentPage === page ? '0 2px 8px rgba(37, 99, 235, 0.3)' : 'none',
                      flexShrink: 0
                    }}
                  >
                    {page}
                  </button>
                ))}

                {/* Last page and ellipsis if needed */}
                {endPage < totalPages && (
                  <>
                    {endPage < totalPages - 1 && (
                      <span style={{
                        color: '#9ca3af',
                        fontWeight: '500',
                        padding: '0 4px',
                        fontSize: 'clamp(12px, 2vw, 14px)',
                        flexShrink: 0
                      }}>
                        ...
                      </span>
                    )}
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      style={{
                        padding: 'clamp(6px, 1vw, 10px) clamp(8px, 1.5vw, 12px)',
                        backgroundColor: '#f3f4f6',
                        color: '#6b7280',
                        border: 'none',
                        borderRadius: '6px',
                        fontWeight: '500',
                        fontSize: 'clamp(12px, 2vw, 14px)',
                        cursor: 'pointer',
                        minWidth: '32px',
                        minHeight: '32px',
                        transition: 'all 0.2s ease',
                        flexShrink: 0
                      }}
                    >
                      {totalPages}
                    </button>
                  </>
                )}
                </div>

                {/* Next Button - Fixed Right */}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: 'clamp(8px, 1.5vw, 12px) clamp(12px, 2vw, 16px)',
                    backgroundColor: currentPage === totalPages ? '#f3f4f6' : '#2563eb',
                    color: currentPage === totalPages ? '#9ca3af' : 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '600',
                    fontSize: 'clamp(12px, 2vw, 14px)',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                    minHeight: '36px',
                    minWidth: '60px',
                    transition: 'all 0.2s ease',
                    opacity: currentPage === totalPages ? 0.6 : 1,
                    flexShrink: 0
                  }}
                >
                  Next →
                </button>
                </div>

                {/* Page Info */}
                <span style={{
                  color: '#6b7280',
                  fontSize: 'clamp(12px, 2vw, 13px)',
                  fontWeight: '500',
                  textAlign: 'center'
                }}>
                  Page {currentPage} of {totalPages}
                </span>
              </div>
            );
          })()}
        </div>
      </main>

      {/* Edit Modal */}
      <EditModal
        todo={editingTodo}
        isOpen={isEditModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSaveEdit}
        isLoading={editLoading}
      />

      {/* Create Modal */}
      {isCreateModalOpen && (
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
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsCreateModalOpen(false);
            }
          }}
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
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{
                fontSize: 'clamp(18px, 4vw, 22px)',
                fontWeight: '600',
                marginBottom: '6px',
                color: '#1f2937',
                margin: 0
              }}>Add task...</h2>
              <p style={{
                fontSize: '14px',
                color: '#6b7280',
                margin: 0
              }}>Add a new task and let's make it happen!</p>
            </div>

            <TodoForm
              onSubmit={(title, description) => {
                handleAddTodo(title, description);
                setIsCreateModalOpen(false);
              }}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}

      {/* View Modal */}
      <ViewModal
        todo={viewingTodo}
        isOpen={isViewModalOpen}
        onClose={handleCloseViewModal}
        onEdit={handleEditFromView}
        onDelete={handleDeleteFromView}
        isLoading={isLoading}
      />
    </div>
  );
}
