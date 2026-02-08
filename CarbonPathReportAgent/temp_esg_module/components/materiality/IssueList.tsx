import React from 'react';
import type { MaterialIssue } from '../../types';

interface IssueListProps {
  issues: MaterialIssue[];
  onSelectIssue: (issue: MaterialIssue) => void;
  selectedIssueIds: Set<string>;
}

const IssueCard: React.FC<{ issue: MaterialIssue; onSelect: () => void; isSelected: boolean; }> = ({ issue, onSelect, isSelected }) => {
  return (
    <div className={`bg-white p-4 rounded-lg shadow-md border flex flex-col transition-all duration-200 ${isSelected ? 'border-gray-200 bg-gray-50' : 'border-gray-200/80 hover:shadow-lg hover:border-green-300'}`}>
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-2">
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                issue.category === '環境面' ? 'bg-green-100 text-green-800' :
                issue.category === '社會面' ? 'bg-blue-100 text-blue-800' :
                'bg-indigo-100 text-indigo-800'
            }`}>{issue.category}</span>
            <span className="text-xs font-mono text-gray-500">{issue.gri}</span>
        </div>
        <h4 className="font-bold text-gray-800">{issue.name}</h4>
        <p className="text-sm text-gray-600 mt-1">{issue.description}</p>
        <div className="mt-3 pt-3 border-t border-gray-200/80 space-y-1.5 text-xs">
            <div>
                <span className="font-semibold text-gray-600"><i className="fa-solid fa-users fa-fw mr-1 text-gray-400"></i>主要利害關係人: </span>
                <span className="text-gray-500">{issue.primaryStakeholders}</span>
            </div>
            <div>
                <span className="font-semibold text-gray-600"><i className="fa-solid fa-people-group fa-fw mr-1 text-gray-400"></i>次要利害關係人: </span>
                <span className="text-gray-500">{issue.secondaryStakeholders}</span>
            </div>
            <div>
                <span className="font-semibold text-gray-600"><i className="fa-solid fa-book-bookmark fa-fw mr-1 text-gray-400"></i>其他標準: </span>
                <span className="text-gray-500">{issue.nonGRI}</span>
            </div>
        </div>
      </div>
      <div className="mt-4 text-right">
        <button
          onClick={onSelect}
          disabled={isSelected}
          className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-colors duration-200 ${
            isSelected 
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-green-600 text-white hover:bg-green-700'
          }`}
          aria-label={isSelected ? `已選擇 ${issue.name}` : `選擇 ${issue.name}`}
        >
          {isSelected ? <><i className="fa-solid fa-check mr-2"></i>已選</> : <><i className="fa-solid fa-plus mr-2"></i>加入</>}
        </button>
      </div>
    </div>
  );
};

export const IssueList: React.FC<IssueListProps> = ({ issues, onSelectIssue, selectedIssueIds }) => {
  if (issues.length === 0) {
    return (
        <div className="flex-grow flex items-center justify-center p-6 bg-white rounded-b-lg">
            <div className="text-center text-gray-500">
                <i className="fa-solid fa-box-open text-3xl mb-3"></i>
                <p>找不到符合條件的議題。</p>
            </div>
        </div>
    );
  }
  
  return (
    <div className="flex-grow overflow-y-auto p-4 bg-gray-50 rounded-b-lg">
      <div className="grid grid-cols-1 gap-4">
        {issues.map(issue => (
          <IssueCard
            key={issue.id}
            issue={issue}
            onSelect={() => onSelectIssue(issue)}
            isSelected={selectedIssueIds.has(issue.id)}
          />
        ))}
      </div>
    </div>
  );
};