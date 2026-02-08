import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ReportEditor } from './components/editor/ReportEditor';
import { RegulationsExplorer } from './components/RegulationsExplorer';
import { HomePage } from './components/HomePage';
import { MaterialityModule } from './components/materiality/MaterialityModule';
import { MaterialityEditor } from './components/MaterialityEditor';
import { TCFDSimulator } from './components/TCFDSimulator';
import { CarbonInventoryDashboard } from './components/carbon/CarbonInventoryDashboard';
import { Scope12Manager } from './components/carbon/Scope12Manager';
import { TCFDAgentPage } from './components/TCFDAgentPage';
import { TCFDModule } from './components/tcfd/TCFDModule';
import type { View } from './types';
import { ModuleProvider } from './context/ModuleContext';
import { Scope3GHGManager } from './components/carbon/Scope3_GHG/Scope3GHGManager';

import { Scope3ISOManager } from './components/carbon/Scope3_ISO/Scope3ISOManager';
import { ManagementProceduresOrchestrator } from './components/carbon/ManagementProcedures/ManagementProceduresOrchestrator';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('home');

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return <HomePage setActiveView={setActiveView} />;
      case 'materiality':
        return <MaterialityEditor />;
      case 'materiality_new':
        return <MaterialityModule />;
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
      case 'scope_3_ghg':
        return <Scope3GHGManager />;
      case 'scope_3_iso':
        return <Scope3ISOManager />;
      case 'management_procedures':
        return <ManagementProceduresOrchestrator />;
      case 'tcfd_agent':
        return <TCFDModule />;
      default:
        return <HomePage setActiveView={setActiveView} />;
    }
  };

  return (
    <ModuleProvider>
      <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar activeView={activeView} setActiveView={setActiveView} />

        {/* Main Content Area */}
        <main className="flex-grow flex flex-col h-screen overflow-hidden relative">
          {/* Top Header / Breadcrumbs (Optional, can be added later) */}
          {/* <header className="bg-white h-16 border-b border-gray-200 flex items-center px-8 flex-shrink-0">
            <h1 className="text-xl font-bold text-gray-800 capitalize">
              {activeView.replace('_', ' ')}
            </h1>
          </header> */}

          {/* Scrollable Content */}
          <div className="flex-grow overflow-y-auto p-4 md:p-8 custom-scrollbar">
            <div className="max-w-7xl mx-auto h-full">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </ModuleProvider>
  );
};

export default App;