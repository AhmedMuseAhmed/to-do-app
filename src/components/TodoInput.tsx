import React, { useState, FormEvent } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

/**
 * TodoInput Component
 * Modern input field with add button for creating new todos
 */
const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 px-5 py-4 bg-white border border-gray-200 rounded-xl 
                     text-gray-900 placeholder-gray-400 
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     shadow-sm hover:shadow-md transition-smooth
                     text-base font-medium"
        />
        <button
          type="submit"
          className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl
                     hover:bg-primary-700 active:bg-primary-800
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
                     shadow-md hover:shadow-lg transition-smooth
                     disabled:opacity-50 disabled:cursor-not-allowed
                     text-base"
          disabled={!input.trim()}
        >
          Add
        </button>
      </div>
    </form>
  );
};

export default TodoInput;

