'use client'

import { useState } from 'react'
import { useTodoStore } from '@/store/todoStore'

export default function TodoForm() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const { addTodo, loading } = useTodoStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    await addTodo(title.trim(), description.trim() || undefined)
    setTitle('')
    setDescription('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Title *
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-field"
          placeholder="What needs to be done?"
          required
        />
      </div>
      
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input-field min-h-[80px] resize-none"
          placeholder="Add more details (optional)"
        />
      </div>
      
      <button
        type="submit"
        disabled={loading || !title.trim()}
        className="btn-primary w-full disabled:opacity-90 disabled:cursor-not-allowed bg-[#FF8F8F]"
      >
        {loading ? 'Adding...' : 'Add Todo'}
      </button>
    </form>
  )
}
