import { create } from 'zustand'
import axios from 'axios'

export interface Todo {
  id: number
  title: string
  description?: string
  completed: boolean
  created_at: string
  updated_at?: string
}

interface TodoStore {
  todos: Todo[]
  loading: boolean
  error: string | null
  fetchTodos: () => Promise<void>
  addTodo: (title: string, description?: string) => Promise<void>
  updateTodo: (id: number, updates: Partial<Todo>) => Promise<void>
  deleteTodo: (id: number) => Promise<void>
  toggleTodo: (id: number) => Promise<void>
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  loading: false,
  error: null,

  fetchTodos: async () => {
    set({ loading: true, error: null })
    try {
      const response = await axios.get(`${API_BASE_URL}/todos`)
      set({ todos: response.data, loading: false })
    } catch (error) {
      set({ 
        error: 'Failed to fetch todos', 
        loading: false 
      })
      console.error('Error fetching todos:', error)
    }
  },

  addTodo: async (title: string, description?: string) => {
    set({ loading: true, error: null })
    try {
      const response = await axios.post(`${API_BASE_URL}/todos`, {
        title,
        description
      })
      set(state => ({ 
        todos: [...state.todos, response.data], 
        loading: false 
      }))
    } catch (error) {
      set({ 
        error: 'Failed to add todo', 
        loading: false 
      })
      console.error('Error adding todo:', error)
    }
  },

  updateTodo: async (id: number, updates: Partial<Todo>) => {
    set({ loading: true, error: null })
    try {
      const response = await axios.put(`${API_BASE_URL}/todos/${id}`, updates)
      set(state => ({
        todos: state.todos.map(todo => 
          todo.id === id ? response.data : todo
        ),
        loading: false
      }))
    } catch (error) {
      set({ 
        error: 'Failed to update todo', 
        loading: false 
      })
      console.error('Error updating todo:', error)
    }
  },

  deleteTodo: async (id: number) => {
    set({ loading: true, error: null })
    try {
      await axios.delete(`${API_BASE_URL}/todos/${id}`)
      set(state => ({
        todos: state.todos.filter(todo => todo.id !== id),
        loading: false
      }))
    } catch (error) {
      set({ 
        error: 'Failed to delete todo', 
        loading: false 
      })
      console.error('Error deleting todo:', error)
    }
  },

  toggleTodo: async (id: number) => {
    const todo = get().todos.find(t => t.id === id)
    if (todo) {
      await get().updateTodo(id, { completed: !todo.completed })
    }
  }
}))
