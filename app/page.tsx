'use client'

import { useEffect } from 'react'
import TodoForm from '@/components/TodoForm'
import TodoList from '@/components/TodoList'
import { useTodoStore } from '@/store/todoStore'

export default function Home() {
  const { fetchTodos } = useTodoStore()

  useEffect(() => {
    fetchTodos()
  }, [fetchTodos])

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8 bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Todo App</h1>
        <p className="text-gray-600">Stay organized and get things done</p>
      </div>
      
      <div className="bg-[#C2E2FA] rounded-lg shadow-lg p-6 mb-6">
        <TodoForm />
      </div>
      
      <div className="bg-[#C2E2FA] rounded-lg shadow-lg p-6">
        <TodoList />
      </div>
    </main>
  )
}
