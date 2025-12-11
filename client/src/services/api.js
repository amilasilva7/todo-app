const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5007/api';

const api = {
  // Get all todos with pagination
  getTodos: async (page = 1, limit = 10, filter = 'all') => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        filter: filter
      });
      const response = await fetch(`${API_BASE_URL}/todos?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch todos');
      }
      const data = await response.json();
      return {
        todos: data.data || [],
        pagination: data.pagination || {}
      };
    } catch (error) {
      console.error('Error fetching todos:', error);
      throw error;
    }
  },

  // Create a new todo
  createTodo: async (title, description) => {
    try {
      const response = await fetch(`${API_BASE_URL}/todos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description }),
      });
      if (!response.ok) {
        throw new Error('Failed to create todo');
      }
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error creating todo:', error);
      throw error;
    }
  },

  // Update a todo
  updateTodo: async (id, title, description) => {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description }),
      });
      if (!response.ok) {
        throw new Error('Failed to update todo');
      }
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  },

  // Toggle todo done status
  toggleTodoDone: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}/done`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error('Failed to toggle todo status');
      }
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error toggling todo status:', error);
      throw error;
    }
  },

  // Delete a todo
  deleteTodo: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error('Failed to delete todo');
      }
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  },
};

export default api;
