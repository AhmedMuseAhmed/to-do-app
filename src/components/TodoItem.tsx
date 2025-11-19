import React, { useState, useRef, useEffect } from 'react';
import { Todo } from '../hooks/useTodos';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

/**
 * TodoItem Component
 * Individual todo item with inline editing, completion toggle, and delete functionality
 */
const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when entering edit mode
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  // Handle edit submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editText.trim() && editText !== todo.text) {
      onUpdate(todo.id, editText);
    }
    setIsEditing(false);
  };

  // Handle cancel edit
  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  // Handle key press in edit mode
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div
      className={`group flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200
                  hover:border-gray-300 hover:shadow-md transition-smooth
                  ${todo.completed ? 'opacity-75' : ''}`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 transition-smooth
                    ${todo.completed
                      ? 'bg-primary-600 border-primary-600'
                      : 'border-gray-300 hover:border-primary-500'
                    }`}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed && (
          <svg
            className="w-full h-full text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Todo Text / Edit Input */}
      {isEditing ? (
        <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSubmit}
            onKeyDown={handleKeyDown}
            className="flex-1 px-3 py-2 border border-primary-500 rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-primary-500
                       text-gray-900 text-base font-medium"
          />
        </form>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className={`flex-1 text-left px-2 py-1 rounded-lg transition-smooth
                      ${todo.completed
                        ? 'line-through text-gray-400'
                        : 'text-gray-900 hover:bg-gray-50'
                      }`}
        >
          <span className="text-base font-medium">{todo.text}</span>
        </button>
      )}

      {/* Delete Button */}
      <button
        onClick={() => onDelete(todo.id)}
        className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 
                   hover:bg-red-50 rounded-lg transition-smooth
                   opacity-0 group-hover:opacity-100"
        aria-label="Delete todo"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

export default TodoItem;

