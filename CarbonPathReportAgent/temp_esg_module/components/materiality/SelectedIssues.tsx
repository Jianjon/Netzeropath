import React, { useMemo } from 'react';
import type { MaterialIssue } from '../../types';

interface SelectedIssuesProps {
  selectedIssues: MaterialIssue[];
  onDeselectIssue: (issue: MaterialIssue) => void;
}

const BalanceBar: React.FC<{ label: string; count: number; color: string; icon: string }> = ({ label, count, color, icon }) => (
    <div className="flex flex-col items-center flex-1">
        <div className="flex items-center text-sm font-semibold">
             <i className={`fa-solid ${icon} mr-1.5 ${color}`}></i>
             <span className="text-gray-600">{label}</span>
        </div>
        <span className="text-xl font-bold text-gray-800 mt-1">{count}</span>
    </div>
);

export const SelectedIssues: React.FC<SelectedIssuesProps> = ({ selectedIssues, onDeselectIssue }) => {
  const count = selectedIssues.length;
  const progress = Math.min((count / 30) * 100, 100);

  const categoryCounts = useMemo(() => {
    const counts: { [key: string]: number } = { '環境面': 0, '社會面': 0, '治理面': 0 };
    selectedIssues.forEach(issue => {
        if (counts[issue.category] !== undefined) {
            counts[issue.category]++;
        }
    });
    return counts;
  }, [selectedIssues]);

  const balanceTip = useMemo(() => {
    if (count === 0) return "請從右側總表中開始新增議題。";
    const tips = [];
    if (categoryCounts['環境面'] < 8) tips.push('環境面');
    if (categoryCounts['社會面'] < 8) tips.push('社會面');
    if (categoryCounts['治理面'] < 8) tips.push('治理面');
    
    if (count > 35) {
        return "已選議題稍多，建議聚焦核心項目。";
    }
    if (tips.length > 0) {
        return `建議增加 ${tips.join('、')} 的議題，以達均衡。`;
    }
    return '議題面向分佈均衡！';
  }, [categoryCounts, count]);
  
  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 bg-gray-50/50 flex-shrink-0">
        <div className="flex items-center">
            <span className={`font-mono text-lg font-semibold ${count > 35 ? 'text-red-600' : 'text-green-700'}`}>{count}</span>
            <span className="text-gray-500 ml-1">/ 30 項目</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
                className={`h-2 rounded-full transition-all duration-300 ${progress >= 100 ? 'bg-red-500' : 'bg-green-600'}`} 
                style={{ width: `${progress}%` }}
            ></div>
        </div>
         <div className="mt-4 p-3 bg-white rounded-lg border border-gray-200/80">
            <h4 className="text-sm font-semibold text-gray-600 mb-2 text-center">ESG 面向平衡儀表板</h4>
            <div className="flex justify-around items-center text-center">
               <BalanceBar label="環境" count={categoryCounts['環境面']} color="text-green-500" icon="fa-leaf" />
               <div className="h-10 w-px bg-gray-200"></div>
               <BalanceBar label="社會" count={categoryCounts['社會面']} color="text-blue-500" icon="fa-users" />
               <div className="h-10 w-px bg-gray-200"></div>
               <BalanceBar label="治理" count={categoryCounts['治理面']} color="text-indigo-500" icon="fa-building-columns" />
            </div>
            <p className="text-xs text-center text-gray-500 mt-2 pt-2 border-t border-gray-200/80">
                <i className={`fa-solid fa-lightbulb mr-1 ${balanceTip.includes('建議') ? 'text-yellow-500' : 'text-green-500'}`}></i>
                {balanceTip}
            </p>
        </div>
      </div>
      <div className="flex-grow overflow-y-auto p-4">
        {selectedIssues.length > 0 ? (
          <ul className="space-y-3">
            {selectedIssues.map(issue => (
              <li 
                key={issue.id}
                className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-md animate-fade-in-fast"
              >
                <div className="flex-grow min-w-0">
                    <p className="font-semibold text-gray-800 truncate">{issue.name}</p>
                    <p className="text-xs text-gray-500">{issue.gri}</p>
                </div>
                <button
                  onClick={() => onDeselectIssue(issue)}
                  className="ml-4 flex-shrink-0 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                  aria-label={`移除 ${issue.name}`}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="h-full flex items-center justify-center text-center text-gray-500">
            <div>
                <i className="fa-solid fa-wand-magic-sparkles text-3xl mb-3"></i>
                <p>請使用右側的「快速篩選範本」</p>
                <p>或從議題總表自由選取來開始。</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};