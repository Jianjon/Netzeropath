
import React, { useState } from 'react';
import type { Module, CourseFlowDetail, ESGTheory, DataRequirements, AIStrategy, PresentationContent } from '../types';
import { PracticalGuide } from './PracticalGuide';

type Tab = 'overview' | 'flow' | 'prompts' | 'deepdive' | 'assessment' | 'guide';

interface ModuleDetailProps {
  module: Module;
  onGoBack: () => void;
  onStart?: () => void;
  startLabel?: string;
}

const DetailCard: React.FC<{ title: string; icon: string; children: React.ReactNode; className?: string }> = ({ title, icon, children, className }) => (
  <div className={`bg-white rounded-lg shadow-lg border border-gray-200/80 ${className}`}>
    <h3 className="font-bold text-xl text-gray-800 flex items-center p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
      <i className={`${icon} mr-3 text-green-600 w-6 text-center`}></i>
      {title}
    </h3>
    <div className="p-6">
      {children}
    </div>
  </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; icon: string; children: React.ReactNode; }> = ({ active, onClick, icon, children }) => (
  <button
    onClick={onClick}
    className={`flex items-center whitespace-nowrap py-4 px-2 mx-2 border-b-2 font-semibold text-md transition-colors duration-200 focus:outline-none ${active
      ? 'border-green-600 text-green-700'
      : 'border-transparent text-gray-500 hover:text-green-600 hover:border-gray-300'
      }`}
  >
    <i className={`${icon} mr-2`}></i>
    {children}
  </button>
);


const CourseFlowDetailDisplay: React.FC<{ details: CourseFlowDetail }> = ({ details }) => {
  return (
    <div className="p-6 bg-green-50/40 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white/60 p-4 rounded-lg border border-gray-200 col-span-1 md:col-span-2">
        <h4 className="font-semibold text-lg text-gray-800 mb-2 flex items-center">
          <i className="fa-solid fa-lightbulb mr-3 text-green-600"></i>
          核心觀念 (Core Concept)
        </h4>
        <p className="text-gray-700">{details.explanation}</p>
      </div>

      {details.method && (
        <div className="bg-white/60 p-4 rounded-lg border border-gray-200">
          <h4 className="font-semibold text-lg text-gray-800 mb-2 flex items-center">
            <i className="fa-solid fa-person-digging mr-3 text-green-600"></i>
            實作方法 (Practical Method)
          </h4>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            {details.method.map((step, i) => <li key={i}>{step}</li>)}
          </ul>
        </div>
      )}

      {details.aiUsage && (
        <div className="bg-white/60 p-4 rounded-lg border border-gray-200">
          <h4 className="font-semibold text-lg text-gray-800 mb-2 flex items-center">
            <i className="fa-solid fa-robot mr-3 text-green-600"></i>
            AI 工具應用 (AI Tool Application)
          </h4>
          <div className="p-4 bg-gray-800 text-white rounded-lg mt-2">
            <p className="font-mono text-lg mb-2">{details.aiUsage.tool}</p>
            <ul className="list-decimal list-inside space-y-2 text-gray-200">
              {details.aiUsage.instructions.map((step, i) => <li key={i}>{step}</li>)}
            </ul>
          </div>
        </div>
      )}

      {details.resources && (
        <div className="bg-white/60 p-4 rounded-lg border border-gray-200 col-span-1 md:col-span-2">
          <h4 className="font-semibold text-lg text-gray-800 mb-2 flex items-center">
            <i className="fa-solid fa-book-bookmark mr-3 text-green-600"></i>
            參考資源 (Resources)
          </h4>
          <ul className="space-y-2">
            {details.resources.map((res, i) => (
              <li key={i}>
                <a href={res.url} target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline hover:text-green-800 transition-colors">
                  {res.title} <i className="fa-solid fa-arrow-up-right-from-square text-xs ml-1"></i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};


// --- Tab Content Components ---

const OverviewTab: React.FC<{ module: Module }> = ({ module }) => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <DetailCard title="學習目標 (Learning Objectives)" icon="fa-solid fa-bullseye">
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          {module.learningObjectives?.map((obj, index) => <li key={index}>{obj}</li>)}
        </ul>
      </DetailCard>
      <DetailCard title="成果輸出 (Deliverables)" icon="fa-solid fa-file-export">
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          {module.deliverables?.map((del, index) => <li key={index}>{del}</li>)}
        </ul>
      </DetailCard>
    </div>
    <DetailCard title="實作引導 (Practical Guide)" icon="fa-solid fa-book-open-reader" className="md:col-span-2">
      <ul className="list-decimal list-inside text-gray-700 space-y-2">
        {module.practicalGuide?.map((guide, index) => <li key={index}>{guide}</li>)}
      </ul>
    </DetailCard>
  </div>
);

const CourseFlowTab: React.FC<{ module: Module }> = ({ module }) => {
  const [expandedRows, setExpandedRows] = useState<number[]>([]);

  const toggleRow = (index: number) => {
    setExpandedRows(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="overflow-hidden bg-white rounded-lg shadow-lg border border-gray-200/80">
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 font-semibold text-gray-600 w-20">編號</th>
              <th className="p-4 font-semibold text-gray-600">教學活動</th>
              <th className="p-4 font-semibold text-gray-600">AI/工具應用</th>
              <th className="p-4 font-semibold text-gray-600">產出</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {module.courseFlow?.map((item, index) => (
              <React.Fragment key={index}>
                <tr
                  className={`hover:bg-gray-50 ${item.details ? 'cursor-pointer' : ''}`}
                  onClick={() => item.details && toggleRow(index)}
                >
                  <td className="p-4 text-gray-700 font-mono">
                    {item.details && (
                      <i className={`fa-solid fa-chevron-right mr-2 transition-transform duration-200 ${expandedRows.includes(index) ? 'rotate-90' : ''}`}></i>
                    )}
                    {item.step}
                  </td>
                  <td className="p-4 text-gray-800 font-medium">{item.activity}</td>
                  <td className="p-4 text-gray-700">{item.aiTool}</td>
                  <td className="p-4 text-gray-700">{item.output}</td>
                </tr>
                {item.details && expandedRows.includes(index) && (
                  <tr className="bg-gray-50">
                    <td colSpan={4} className="p-0 border-l-4 border-green-400">
                      <CourseFlowDetailDisplay details={item.details} />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AIPromptsTab: React.FC<{ module: Module }> = ({ module }) => (
  <div className="space-y-6">
    {module.aiPrompts?.map((prompt, index) => (
      <div key={index} className="bg-gray-800 text-white rounded-lg shadow-lg overflow-hidden">
        <h4 className="text-lg font-bold p-4 bg-gray-900/80 flex items-center">
          <i className="fa-solid fa-terminal mr-3 text-green-400"></i>
          {prompt.title}
        </h4>
        <pre className="p-4 text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gray-800">
          <code>{prompt.prompt}</code>
        </pre>
      </div>
    ))}
  </div>
);

const DeepDiveTab: React.FC<{ module: Module }> = ({ module }) => (
  <div className="space-y-8">
    {module.esgTheory && (
      <DetailCard title="ESG 理論與標準" icon="fa-solid fa-book-open">
        <p className="text-gray-700 mb-4">{module.esgTheory.coreConcept}</p>
        <h4 className="font-semibold text-md text-gray-800 mb-2">對應標準條文:</h4>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
          {module.esgTheory.standards.map((std, i) => <li key={i}><strong>{std.name}:</strong> {std.description}</li>)}
        </ul>
        <div className="p-4 bg-green-50/70 border-l-4 border-green-300 rounded-r-lg">
          <h4 className="font-semibold text-md text-green-800 mb-2">{module.esgTheory.caseStudy.title}</h4>
          <p className="text-green-900/90">{module.esgTheory.caseStudy.content}</p>
        </div>
      </DetailCard>
    )}
    {module.dataRequirements && (
      <DetailCard title="資料需求與可信來源" icon="fa-solid fa-database">
        <h4 className="font-semibold text-md text-gray-800 mb-2">必填欄位表:</h4>
        <div className="overflow-x-auto mb-4 rounded-lg border border-gray-200">
          <table className="w-full text-sm">
            <thead className="bg-gray-100"><tr>{Object.keys(module.dataRequirements.requiredFields[0]).map(k => <th key={k} className="p-3 font-semibold text-left text-gray-600">{k.charAt(0).toUpperCase() + k.slice(1)}</th>)}</tr></thead>
            <tbody className="divide-y divide-gray-200">
              {module.dataRequirements.requiredFields.map((field, i) => <tr key={i} className="odd:bg-white even:bg-gray-50/70">
                {Object.values(field).map((val, j) => <td key={j} className="p-3">{val}</td>)}
              </tr>)}
            </tbody>
          </table>
        </div>
        <h4 className="font-semibold text-md text-gray-800 mb-2">資料來源:</h4>
        <p className="text-gray-700"><strong>內部:</strong> {module.dataRequirements.dataSources.internal.join(', ')}</p>
        <p className="text-gray-700 mb-4"><strong>外部:</strong> {module.dataRequirements.dataSources.external.map(e => <a href={e.url} key={e.name} target="_blank" rel="noopener noreferrer" className="text-green-700 hover:underline mr-4">{e.name}</a>)}</p>
        <h4 className="font-semibold text-md text-gray-800 mb-2">缺資料時的替代方案:</h4>
        <p className="text-gray-700">{module.dataRequirements.alternativeSolutions}</p>
      </DetailCard>
    )}
    {module.aiStrategy && (
      <DetailCard title="AI 策略與工具鏈" icon="fa-solid fa-microchip">
        <ol className="relative border-l border-gray-200 ml-3">
          {module.aiStrategy.toolchain.map((item, i) => (
            <li key={i} className="mb-6 ml-6">
              <span className="absolute flex items-center justify-center w-6 h-6 bg-green-200 rounded-full -left-3 ring-8 ring-white">
                <i className="fa-solid fa-robot text-green-700 text-xs"></i>
              </span>
              <h5 className="font-semibold text-lg text-gray-800">{item.step}</h5>
              <p className="text-sm text-gray-600">{item.description}</p>
            </li>
          ))}
        </ol>
        <div className="p-4 bg-yellow-50/70 border-l-4 border-yellow-300 rounded-r-lg mt-4">
          <p className="text-yellow-900/90">{module.aiStrategy.rationale}</p>
        </div>
      </DetailCard>
    )}
  </div>
);

const AssessmentQATab: React.FC<{ module: Module }> = ({ module }) => (
  <div className="space-y-8">
    <DetailCard title="評量方式 & 銜接單元" icon="fa-solid fa-clipboard-check">
      <div>
        <h4 className="font-semibold text-md text-gray-800 mb-2">評量方式:</h4>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          {module.assessment?.evaluation.map((ev, index) => <li key={index}>{ev}</li>)}
        </ul>
        <h4 className="font-semibold text-md text-gray-800 mb-2">銜接單元:</h4>
        <p className="text-gray-700">{module.assessment?.nextSteps}</p>
      </div>
    </DetailCard>
    {module.qaChecklist && (
      <DetailCard title="品質保證清單 (QA Checklist)" icon="fa-solid fa-shield-halved">
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          {module.qaChecklist.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </DetailCard>
    )}
  </div>
);

const PracticalGuideTab: React.FC<{ content: PresentationContent }> = ({ content }) => (
  <PracticalGuide content={content} />
);


export const ModuleDetail: React.FC<ModuleDetailProps> = (props) => {
  const { module, onGoBack, onStart, startLabel } = props;
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab module={module} />;
      case 'flow':
        return <CourseFlowTab module={module} />;
      case 'prompts':
        return <AIPromptsTab module={module} />;
      case 'deepdive':
        return <DeepDiveTab module={module} />;
      case 'assessment':
        return <AssessmentQATab module={module} />;
      case 'guide':
        return module.presentationContent ? <PracticalGuideTab content={module.presentationContent} /> : null;
      default:
        return null;
    }
  };


  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={onGoBack}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
        >
          <i className="fa-solid fa-arrow-left mr-2"></i>
          返回模組列表
        </button>
        {props.onStart && (
          <button
            onClick={props.onStart}
            className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-bold rounded-md shadow-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform transform hover:scale-105"
          >
            {props.startLabel || '開始執行'}
            <i className="fa-solid fa-arrow-right ml-2"></i>
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200/80">
        <div className="p-6 md:p-8 bg-gray-50/70 border-b border-gray-200">
          <div className="flex items-start space-x-4">
            <i className={`${module.icon} text-4xl text-green-600 mt-2 fa-fw`}></i>
            <div>
              <span className="block text-lg font-semibold text-green-600">{module.id}</span>
              <h2 className="text-3xl font-bold text-gray-900">{module.title}</h2>
              <p className="text-md text-gray-500 mt-1">{module.description}</p>
            </div>
          </div>
        </div>

        <div className="border-b border-gray-200 bg-white sticky top-[68px] z-10">
          <nav className="flex space-x-2 px-6 overflow-x-auto">
            <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon="fa-solid fa-eye">總覽</TabButton>
            <TabButton active={activeTab === 'flow'} onClick={() => setActiveTab('flow')} icon="fa-solid fa-sitemap">課程流程</TabButton>
            <TabButton active={activeTab === 'deepdive'} onClick={() => setActiveTab('deepdive')} icon="fa-solid fa-magnifying-glass-chart">深度解析</TabButton>
            {module.presentationContent && (
              <TabButton active={activeTab === 'guide'} onClick={() => setActiveTab('guide')} icon="fa-solid fa-person-chalkboard">教學簡報</TabButton>
            )}
            <TabButton active={activeTab === 'prompts'} onClick={() => setActiveTab('prompts')} icon="fa-solid fa-terminal">AI 提示語</TabButton>
            <TabButton active={activeTab === 'assessment'} onClick={() => setActiveTab('assessment')} icon="fa-solid fa-clipboard-check">評量與品保</TabButton>
          </nav>
        </div>

        <div className="p-6 md:p-8 bg-gray-50/50">
          <div className="animate-fade-in-fast">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};
