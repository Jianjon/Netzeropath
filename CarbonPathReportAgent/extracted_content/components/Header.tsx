
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <div className="flex items-center text-2xl font-bold text-green-700">
          <i className="fa-solid fa-leaf mr-3 text-3xl"></i>
          <span>NetZeroPath</span>
        </div>
      </div>
    </header>
  );
};
