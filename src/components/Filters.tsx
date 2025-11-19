import React from 'react';
import { Filter } from '../hooks/useTodos';

interface FiltersProps {
  currentFilter: Filter;
  onFilterChange: (filter: Filter) => void;
}

/**
 * Filters Component
 * Filter buttons for All, Active, and Completed todos
 */
const Filters: React.FC<FiltersProps> = ({ currentFilter, onFilterChange }) => {
  const filters: { label: string; value: Filter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm transition-smooth
                     ${currentFilter === filter.value
                       ? 'bg-white text-primary-600 shadow-sm'
                       : 'text-gray-600 hover:text-gray-900'
                     }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default Filters;

