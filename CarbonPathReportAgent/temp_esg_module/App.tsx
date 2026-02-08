import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ReportEditor } from './components/editor/ReportEditor';
import { RegulationsExplorer } from './components/RegulationsExplorer';
import { HomePage } from './components/HomePage';
import { MaterialityEditor } from './components/MaterialityEditor';
import { TCFDSimulator } from './components/TCFDSimulator';
import { CarbonInventoryDashboard } from './components/carbon/CarbonInventoryDashboard';
import { Scope12Manager } from './components/carbon/Scope12Manager';
import type { View } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('home');

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return <HomePage setActiveView={setActiveView} />;
      case 'materiality':
        return <MaterialityEditor />;
      case 'editor':
        return <ReportEditor />;
      case 'regulations':
        return <RegulationsExplorer />;
      case 'tcfd':
        return <TCFDSimulator setActiveView={setActiveView} />;
      case 'carbon_inventory':
        return <CarbonInventoryDashboard setActiveView={setActiveView} />;
      case 'scope_1_2':
        return <Scope12Manager onBack={() => setActiveView('carbon_inventory')} />;
      default:
        return <HomePage setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 md:py-12 flex-grow flex flex-col">
        <div className="mb-8 flex-shrink-0">
          <div className="flex border-b border-gray-300">
            <button
              onClick={() => setActiveView('home')}
              className={`py-2 px-6 text-lg font-semibold transition-colors duration-200 border-b-2 ${activeView === 'home'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-500 hover:text-green-800 hover:border-gray-300'
                }`}
            >
              <i className="fa-solid fa-house mr-2"></i>首頁
            </button>
            <button
              onClick={() => setActiveView('materiality')}
              className={`py-2 px-6 text-lg font-semibold transition-colors duration-200 border-b-2 ${activeView === 'materiality'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-500 hover:text-green-800 hover:border-gray-300'
                }`}
            >
              <i className="fa-solid fa-sitemap mr-2"></i>重大議題編輯器
            </button>
            <button
              onClick={() => setActiveView('editor')}
              className={`py-2 px-6 text-lg font-semibold transition-colors duration-200 border-b-2 ${activeView === 'editor'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-500 hover:text-green-800 hover:border-gray-300'
                }`}
            >
              <i className="fa-solid fa-pen-to-square mr-2"></i>報告書編輯器
            </button>
            <button
              onClick={() => setActiveView('regulations')}
              className={`py-2 px-6 text-lg font-semibold transition-colors duration-200 border-b-2 ${activeView === 'regulations'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-500 hover:text-green-800 hover:border-gray-300'
                }`}
            >
              <i className="fa-solid fa-scale-balanced mr-2"></i>法規標準對照
            </button>
            <button
              onClick={() => setActiveView('tcfd')}
              className={`py-2 px-6 text-lg font-semibold transition-colors duration-200 border-b-2 flex items-center gap-2 ${activeView === 'tcfd'
                ? 'border-green-600 text-green-700'
                : 'border-transparent text-gray-500 hover:text-green-800 hover:border-gray-300'
                }`}
            >
              <i className="fa-solid fa-cloud-sun-rain"></i>
              <span>TCFD模擬器</span>
              <span className="text-xs bg-yellow-400 text-yellow-900 font-bold px-2 py-0.5 rounded-full animate-pulse">製作中</span>
            </button>
          </div>
        </div>
        <div className="flex-grow min-h-0">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm flex-shrink-0">
        <p>&copy; {new Date().getFullYear()} CarbonPath. 版權所有。</p>
      </footer>
    </div>
  );
};

export default App;