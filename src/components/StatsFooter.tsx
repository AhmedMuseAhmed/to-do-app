import React from 'react';

interface StatsFooterProps {
  total: number;
  active: number;
  completed: number;
  onClearCompleted: () => void;
}

/**
 * StatsFooter Component
 * Displays todo statistics and clear completed button
 */
const StatsFooter: React.FC<StatsFooterProps> = ({
  total,
  active,
  completed,
  onClearCompleted,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-200">
      <div className="text-sm text-gray-600 font-medium">
        <span className="text-gray-900 font-semibold">{active}</span> of{' '}
        <span className="text-gray-900 font-semibold">{total}</span> tasks remaining
      </div>
      
      {completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="px-4 py-2 text-sm font-semibold text-red-600 
                     hover:bg-red-50 rounded-lg transition-smooth
                     focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Clear completed ({completed})
        </button>
      )}
    </div>
  );
};

export default StatsFooter;

