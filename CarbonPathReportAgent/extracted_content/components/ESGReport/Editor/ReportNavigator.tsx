import React from 'react';
import type { ReportSection } from '../../../constants/ESGReport/types';

interface SectionItemProps {
  section: ReportSection;
  activeSectionId: string;
  onSelect: (id: string) => void;
  level: number;
  exportedSections: Set<string>;
}

const SectionItem: React.FC<SectionItemProps> = ({ section, activeSectionId, onSelect, level, exportedSections }) => {
  const isActive = section.id === activeSectionId;
  const isExported = exportedSections.has(section.id);
  const hasChildren = section.children && section.children.length > 0;

  return (
    <li>
      <button
        onClick={() => onSelect(section.id)}
        className={`w-full text-left flex items-center py-2.5 transition-all duration-200 ease-in-out border-l-4 ${isActive
            ? 'bg-green-50 text-green-800 font-semibold border-green-500'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 border-transparent'
          }`}
        style={{ paddingLeft: `${level * 1.5 + 1}rem` }}
      >
        <span className="truncate flex-grow">{section.title}</span>
        {isExported && <i className="fa-solid fa-check text-green-500 ml-2 mr-4 flex-shrink-0" title="已輸出至報告"></i>}
      </button>
      {hasChildren && (
        <ul className="border-l border-gray-200/80">
          {section.children?.map(child => (
            <SectionItem
              key={child.id}
              section={child}
              activeSectionId={activeSectionId}
              onSelect={onSelect}
              level={level + 1}
              exportedSections={exportedSections}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

interface ReportNavigatorProps {
  structure: ReportSection[];
  activeSectionId: string;
  onSelect: (id: string) => void;
  exportedSections: Set<string>;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const ReportNavigator: React.FC<ReportNavigatorProps> = ({ structure, activeSectionId, onSelect, exportedSections, isCollapsed, onToggleCollapse }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200/80 h-full flex flex-col overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex-shrink-0 flex items-center">
        {!isCollapsed && (
          <h2 className="text-lg font-bold text-gray-800 truncate flex-grow">報告書結構</h2>
        )}
        <button
          onClick={onToggleCollapse}
          className={`text-gray-500 hover:text-gray-800 transition-colors focus:outline-none ${isCollapsed ? 'mx-auto' : ''}`}
          aria-label={isCollapsed ? "展開導覽" : "收合導覽"}
          title={isCollapsed ? "展開導覽" : "收合導覽"}
        >
          <i className={`fa-solid ${isCollapsed ? 'fa-angles-right' : 'fa-angles-left'}`}></i>
        </button>
      </div>
      <nav className={`flex-grow overflow-y-auto transition-opacity duration-200 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
        {!isCollapsed && (
          <ul className="py-2">
            {structure.map(section => (
              <SectionItem
                key={section.id}
                section={section}
                activeSectionId={activeSectionId}
                onSelect={onSelect}
                level={0}
                exportedSections={exportedSections}
              />
            ))}
          </ul>
        )}
      </nav>
    </div>
  );
};
