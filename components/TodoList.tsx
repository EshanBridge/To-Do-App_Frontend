'use client'

import { useTodoStore } from '@/store/todoStore'
import TodoItem from './TodoItem'

export default function TodoList() {
  const { todos, loading, error } = useTodoStore()

  if (loading && todos.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading todos...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-2">⚠️ Error</div>
        <p className="text-gray-600">{error}</p>
      </div>
    )
  }

  if (todos.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 mb-2">📝</div>
        <p className="text-gray-600">No todos yet. Add one above to get started!</p>
      </div>
    )
  }

  const completedTodos = todos.filter(todo => todo.completed)
  const pendingTodos = todos.filter(todo => !todo.completed)

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Your Todos</h2>
        <div className="text-sm text-gray-600">
          {pendingTodos.length} pending, {completedTodos.length} completed
        </div>
      </div>

      {pendingTodos.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-700">Pending</h3>
          {pendingTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}

      {completedTodos.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-gray-700">Completed</h3>
          {completedTodos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  )
}
