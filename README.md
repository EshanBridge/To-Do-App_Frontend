# Todo App Frontend

A modern Todo application built with Next.js, Tailwind CSS, and Zustand for state management.

## Features

- ✨ Modern, responsive UI with Tailwind CSS
- 🔄 Real-time state management with Zustand
- 📱 Mobile-friendly design
- ⚡ Fast and efficient with Next.js
- 🎯 Full CRUD operations for todos
- ✅ Mark todos as complete/incomplete
- ✏️ Edit todos inline
- 🗑️ Delete todos with confirmation

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Axios** - HTTP client

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
├── app/                 # Next.js app directory
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── TodoForm.tsx    # Todo creation form
│   ├── TodoList.tsx    # Todo list display
│   └── TodoItem.tsx    # Individual todo item
└── store/             # Zustand store
    └── todoStore.ts   # Todo state management
```

## API Integration

The frontend connects to the FastAPI backend running on `http://localhost:8000`. Make sure the backend is running before starting the frontend.

