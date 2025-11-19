import React from 'react';
import { useTodos } from './hooks/useTodos';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Filters from './components/Filters';
import StatsFooter from './components/StatsFooter';

/**
 * Main App Component
 * Beautiful, modern To-Do List application with full functionality
 */
const App: React.FC = () => {
  const {
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    clearCompleted,
    stats,
  } = useTodos();

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <Header />

        {/* Main Card Container */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8">
          {/* Input Section */}
          <TodoInput onAdd={addTodo} />

          {/* Filters Section */}
          <div className="mb-6">
            <Filters currentFilter={filter} onFilterChange={setFilter} />
          </div>

          {/* Todo List Section */}
          <div className="mb-6 min-h-[200px]">
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onUpdate={updateTodo}
              onDelete={deleteTodo}
            />
          </div>

          {/* Stats Footer */}
          {stats.total > 0 && (
            <StatsFooter
              total={stats.total}
              active={stats.active}
              completed={stats.completed}
              onClearCompleted={clearCompleted}
            />
          )}
        </div>

        {/* Footer Attribution */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Built with React + TypeScript + Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
};

export default App;

