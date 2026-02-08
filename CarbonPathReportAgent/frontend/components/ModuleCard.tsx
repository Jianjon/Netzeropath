
import React from 'react';
import type { Module } from '../types';

interface ModuleCardProps {
  module: Module;
  onSelect: (module: Module) => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ module, onSelect }) => {
  return (
    <div
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 cursor-pointer flex flex-col overflow-hidden border border-gray-200/80 group"
      onClick={() => onSelect(module)}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && onSelect(module)}
      aria-label={`Select module ${module.title}`}
    >
      <div className="p-6 bg-gradient-to-br from-green-600 to-green-700 text-white flex justify-between items-center">
        <div className="flex items-center space-x-4 min-w-0">
          <i className={`${module.icon} text-3xl fa-fw`}></i>
          <h3 className="text-xl font-bold leading-tight truncate">{module.title}</h3>
        </div>
        <span className="text-sm font-mono bg-green-800/80 px-2 py-1 rounded-md flex-shrink-0 ml-2">{module.id}</span>
      </div>
      <div className="p-6 flex-grow">
        <p className="text-gray-600">{module.description}</p>
      </div>
      <div className="p-4 bg-gray-50 text-right text-green-600 font-semibold group-hover:text-green-700 transition-colors">
        開始學習 &rarr;
      </div>
    </div>
  );
};
