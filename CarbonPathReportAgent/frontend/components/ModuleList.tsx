
import React from 'react';
import { ModuleCard } from './ModuleCard';
import type { Module, Topic } from '../types';

interface ModuleListProps {
  topics: Topic[];
  onSelectModule: (module: Module) => void;
}

export const ModuleList: React.FC<ModuleListProps> = ({ topics, onSelectModule }) => {
  return (
    <div className="space-y-8">
      {topics.map((topic) => (
        <section key={topic.id} aria-labelledby={topic.id} className="pt-8 first:pt-0">
          <div className="mb-8 text-center md:text-left">
            <h2 id={topic.id} className="text-3xl md:text-4xl font-bold text-gray-800 inline-block">
              {topic.title}
            </h2>
             <div className="mt-1 h-1 w-24 bg-green-500 mx-auto md:mx-0"></div>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto md:mx-0">{topic.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {topic.modules.map((module) => (
              <ModuleCard key={module.id} module={module} onSelect={onSelectModule} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
