import React, { useState } from 'react';
import type { CourseNode, CurrentPosition } from '../types';
import { BookOpenIcon, CheckCircleIcon, DocumentTextIcon, LockClosedIcon, SparklesIcon, ChevronDoubleLeftIcon, ChevronDownIcon, ChevronRightIcon } from './Icons';

interface SidebarProps {
  course: CourseNode[];
  currentPosition: CurrentPosition;
  onSelectNode: (nodeId: string) => void;
  isSidebarOpen: boolean;
  onToggle: () => void;
}

const SidebarNode: React.FC<{
  node: CourseNode;
  level: number;
  currentPosition: CurrentPosition;
  onSelectNode: (nodeId: string) => void;
}> = ({ node, level, currentPosition, onSelectNode }) => {
  const [isExpanded, setIsExpanded] = useState(level < 1); // Expand top levels by default
  const hasChildren = node.children && node.children.length > 0;
  const isActive = currentPosition.activeNodeId === node.id;
  const isClickable = node.isUnlocked || node.isCompleted;

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    } else if (isClickable) {
      onSelectNode(node.id);
    }
  };

  return (
    <div className="select-none">
      <div
        onClick={handleClick}
        className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors cursor-pointer ${isActive
            ? 'bg-sky-100 text-sky-700 font-semibold'
            : isClickable
              ? 'text-slate-600 hover:bg-slate-200'
              : 'text-slate-400 cursor-not-allowed'
          }`}
        style={{ paddingLeft: `${level * 12 + 12}px` }}
      >
        {/* Icon */}
        {node.isCompleted ? (
          <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0" />
        ) : hasChildren ? (
          <BookOpenIcon className="w-4 h-4 text-slate-500 flex-shrink-0" />
        ) : node.isUnlocked ? (
          <DocumentTextIcon className="w-4 h-4 text-slate-500 flex-shrink-0" />
        ) : (
          <LockClosedIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
        )}

        <span className={`flex-1 truncate text-sm ${node.isCompleted ? 'line-through' : ''}`}>
          {node.title}
        </span>

        {/* Expand/Collapse Icon */}
        {hasChildren && (
          <div className="text-slate-400">
            {isExpanded ? <ChevronDownIcon className="w-4 h-4" /> : <ChevronRightIcon className="w-4 h-4" />}
          </div>
        )}
      </div>

      {/* Children */}
      {hasChildren && isExpanded && (
        <div className="mt-1">
          {node.children!.map((child) => (
            <SidebarNode
              key={child.id}
              node={child}
              level={level + 1}
              currentPosition={currentPosition}
              onSelectNode={onSelectNode}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ course, currentPosition, onSelectNode, isSidebarOpen, onToggle }) => {
  return (
    <div className={`fixed inset-y-0 left-0 z-40 w-80 bg-slate-50 border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:flex-shrink-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-5 border-b border-slate-200 flex items-center gap-3">
        <SparklesIcon className="w-8 h-8 text-sky-500 flex-shrink-0" />
        <h2 className="text-xl font-bold text-slate-800 truncate">課程大綱</h2>
      </div>
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {course.map((node) => (
          <SidebarNode
            key={node.id}
            node={node}
            level={0}
            currentPosition={currentPosition}
            onSelectNode={onSelectNode}
          />
        ))}
      </nav>
      <div className="p-3 border-t border-slate-200 hidden md:block">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 p-2 rounded-md text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors"
          aria-label={isSidebarOpen ? '收合側邊欄' : '展開側邊欄'}
        >
          <ChevronDoubleLeftIcon className={`w-6 h-6 transition-transform duration-300 ${!isSidebarOpen && 'rotate-180'}`} />
          <span className="text-sm font-medium">收合</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
