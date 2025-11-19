import React from 'react';

/**
 * Header Component
 * Beautiful, modern header for the To-Do List App
 */
const Header: React.FC = () => {
  return (
    <header className="mb-8 text-center">
      <h1 className="text-5xl font-bold text-gray-900 mb-2 tracking-tight">
        To-Do List
      </h1>
      <p className="text-gray-500 text-lg font-medium">
        Stay organized and productive
      </p>
    </header>
  );
};

export default Header;

