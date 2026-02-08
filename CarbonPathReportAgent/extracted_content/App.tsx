import React, { useState, useMemo, useEffect } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Header } from './components/Header';
import { TCFDSimulator } from './components/TCFDSimulatorWrapper';
import { TCFDProvider } from './contexts/TCFDContext';
import { TCFDWizard } from './components/TCFD/TCFDWizard';
import { IFRSS2Wizard } from './components/IFRSS2/IFRSS2Wizard';
import { IFRSS2Simulator } from './components/IFRSS2SimulatorWrapper';
import { ESGReportSimulator } from './components/ESGReportSimulator';
import { SASBSimulator } from './components/SASBSimulator';
import { SBTiSimulator } from './components/SBTiSimulator';
import { CarbonManagementSimulator } from './components/CarbonManagementSimulator';
import { IFRSS1Intro } from './components/IFRSS1Intro';
import { IFRSS1Simulator } from './components/IFRSS1Simulator';
import { ESGReportIntegration } from './components/ESGReport/Integration/ESGReportIntegration';
import { ProfileManager } from './components/ProfileManager';
import { AILearningInterface } from './components/AIConsultant/AILearningInterface';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ModuleProvider } from './context/ModuleContext';
import { LoginPage } from './components/Auth/LoginPage';
import { MarketingPage } from './components/MarketingPage';
import { TCFDAgentService } from './services/TCFDAgentService';
import { EnhancedCompanyProfileService } from './services/EnhancedCompanyProfileService';
import { UnderDevelopmentPage } from './components/shared/UnderDevelopmentPage';
import { ModuleDashboardLayout } from './components/shared/ModuleDashboardLayout';
import { MODULE_CONTENT } from './data/moduleContent';
import { CarbonInventoryLayout } from './components/CarbonManagement/CarbonInventoryLayout';
import { CarbonInventoryDashboard } from './components/CarbonManagement/CarbonInventoryDashboard';

import { Scope12Orchestrator } from './components/CarbonManagement/Scope12/Scope12Orchestrator';
import { Scope12Layout } from './components/CarbonManagement/Scope12/Scope12Layout';
import { Scope3Orchestrator } from './components/CarbonManagement/Scope3/Scope3Orchestrator';
import { ManagementProceduresOrchestrator } from './components/CarbonManagement/ManagementProcedures/ManagementProceduresOrchestrator';
import { Scope12Plan } from './components/CarbonManagement/Scope12/Scope12Plan';
import { Scope12Check } from './components/CarbonManagement/Scope12/Scope12Check';
import { Scope12Act } from './components/CarbonManagement/Scope12/Scope12Act';
import type { View } from './types';

const AppContent: React.FC = () => {
  const { user, loading, signOut } = useAuth();
  const [activeView, setActiveView] = useState<View>('profile-manager');
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);
  const [assistantMessages, setAssistantMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [sidebarWidth, setSidebarWidth] = useState(400);

  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [projectName, setProjectName] = useState<string | undefined>(undefined);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);

  // AI Assistant State
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);

  // Shared Profile State (for AI Context)
  const [profile, setProfile] = useState<any>({
    industry: '',
    revenue: '',
    regions: [],
    valueChain: [],
    timeHorizons: { short: '1-3年', medium: '3-5年', long: '5-10年' },
    governance: { boardOversight: '', managementRole: '', reportingFrequency: '' }
  });

  // Sync URL with activeView
  const location = useLocation();
  useEffect(() => {
    const path = location.pathname.substring(1); // Remove leading slash
    if (path && path !== activeView) {
      // Handle nested paths like carbon-inventory/scope12
      // If path matches a known view, set it.
      // Simple mapping for now: direct match
      // But carbon-inventory/scope12 needs to be mapped to 'carbon-inventory-scope12' if that's the view ID.
      // Let's check if the path corresponds to a view ID directly or needs transformation.

      // For now, let's try direct mapping if the path exists in our View type (conceptually)
      // Or just use the path as the view ID if it matches.

      // Special handling for nested routes if needed
      let viewId = path;
      if (path.startsWith('carbon-inventory/')) {
        viewId = path.replace('/', '-');
      }

      setActiveView(viewId as View);
    }
  }, [location]);

  // Initialize Agent Service
  const agentService = useMemo(() => new TCFDAgentService(import.meta.env.VITE_GOOGLE_API_KEY || ''), []);

  // Sync active profile from ProfileManager
  useEffect(() => {
    const loadActiveProfile = () => {
      const active = EnhancedCompanyProfileService.getActiveProfile();
      if (active) {
        // Update project name for TopBar
        setProjectName(active.companyName);

        // Map EnhancedProfile to the simpler profile structure used by TCFD/Assistant
        setProfile((prev: any) => ({
          ...prev,
          industry: active.sasbIndustry,
          revenue: active.revenueRange,
          description: active.businessDescription,
          name: active.companyName,
          // Add other mappings as needed
        }));
      } else {
        setProjectName(undefined);
      }
    };
    loadActiveProfile();

    // Listen for storage changes (if ProfileManager updates localStorage)
    window.addEventListener('storage', loadActiveProfile);

    // Also listen for a custom event for immediate updates within the same window
    window.addEventListener('project-changed', loadActiveProfile);

    return () => {
      window.removeEventListener('storage', loadActiveProfile);
      window.removeEventListener('project-changed', loadActiveProfile);
    };
  }, [activeView]); // Reload when view changes

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-4xl text-purple-600 mb-4"></i>
          <p className="text-gray-600">載入中...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (showLogin) {
      return <LoginPage />;
    }
    return (
      <MarketingPage
        onLogin={() => setShowLogin(true)}
        onGetStarted={() => setShowLogin(true)}
      />
    );
  }

  const activeUser = user || { email: 'test@example.com', displayName: 'Test User' };

  const handleNavigate = (view: View) => {
    setActiveView(view);
    navigate('/' + view);
    // Ensure sidebar is visible when navigating
    setIsSidebarVisible(true);
  };

  // Global Assistant State


  const renderContent = () => {
    console.log('RENDER CONTENT. activeView:', activeView);
    console.log('MODULE_CONTENT keys:', Object.keys(MODULE_CONTENT));
    console.log('Is esg-environment-overview?', activeView === 'esg-environment-overview');
    if (activeView === 'esg-environment-overview') {
      console.log('Rendering esg-environment-overview. Data:', MODULE_CONTENT['esg-environment-overview']);
    }
    switch (activeView) {
      // Module 0: Project Nexus
      case 'profile-manager':
        return <ProfileManager />;

      // Module 1: Carbon Management


      // Let's fix the case for 'carbon-mgmt' to be the intro page.
      case 'carbon-mgmt':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-mgmt']} onNavigate={handleNavigate} />;

      case 'carbon-inventory':
        console.log('Rendering CarbonInventoryLayout');
        return (
          <CarbonInventoryLayout>
            <CarbonInventoryDashboard setActiveView={handleNavigate} />
          </CarbonInventoryLayout>
        );

      case 'carbon-inventory-scope12':
        return (
          <Scope12Layout showStepper={false}>
            <ModuleDashboardLayout
              data={MODULE_CONTENT['carbon-inventory-scope12']}
              onNavigate={handleNavigate}
              onStart={() => handleNavigate('carbon-inventory-scope12-plan')}
            />
          </Scope12Layout>
        );

      // NEW: Scope 1 & 2
      // case 'carbon-inventory-scope12-new': // Removed as per instruction
      //   return (
      //     <Scope12Layout>
      //       <Scope12Orchestrator onBack={() => handleNavigate('carbon-inventory')} />
      //     </Scope12Layout>
      //   );

      case 'carbon-inventory-verification':
        return (
          <ModuleDashboardLayout
            data={MODULE_CONTENT['carbon-inventory-verification']}
            onNavigate={handleNavigate}
            onStart={() => handleNavigate('carbon-inventory-verification-exec')}
          />
        );

      case 'carbon-inventory-verification-exec':
        return (
          <ManagementProceduresOrchestrator onBack={() => handleNavigate('carbon-inventory')} />
        );

      case 'carbon-inventory-scope12-exec':
        return (
          <Scope12Layout>
            <Scope12Orchestrator onBack={() => handleNavigate('carbon-inventory')} />
          </Scope12Layout>
        );

      case 'carbon-inventory-scope12-plan':
        return (
          <Scope12Layout>
            <Scope12Plan onNext={() => handleNavigate('carbon-inventory-scope12-exec')} />
          </Scope12Layout>
        );

      case 'carbon-inventory-scope12-check':
        return (
          <Scope12Layout>
            <Scope12Check />
          </Scope12Layout>
        );

      case 'carbon-inventory-scope12-act':
        return (
          <Scope12Layout>
            <Scope12Act />
          </Scope12Layout>
        );

      case 'carbon-inventory-scope3-iso':
        return (
          <ModuleDashboardLayout
            data={MODULE_CONTENT['carbon-inventory-scope3-iso']}
            onNavigate={handleNavigate}
            onStart={() => handleNavigate('carbon-inventory-scope3-iso-exec')}
          />
        );

      case 'carbon-inventory-scope3-iso-exec':
        return (
          <Scope3Orchestrator
            standard="ISO"
            onBack={() => handleNavigate('carbon-inventory')}
            projectId={projectName || 'default_company'}
          />
        );

      case 'carbon-inventory-scope3-ghg':
        return (
          <ModuleDashboardLayout
            data={MODULE_CONTENT['carbon-inventory-scope3-ghg']}
            onNavigate={handleNavigate}
            onStart={() => handleNavigate('carbon-inventory-scope3-ghg-exec')}
          />
        );

      case 'carbon-inventory-scope3-ghg-exec':
        return (
          <Scope3Orchestrator
            standard="GHG"
            onBack={() => handleNavigate('carbon-inventory')}
            projectId={projectName || 'default_company'}
          />
        );
      //       onCloseAssistant={() => setIsAssistantOpen(false)}
      //       onProjectChange={setProjectName}
      //     />
      //   );

      case 'ifrs-s2-wizard':
        return (
          <IFRSS2Wizard
            isAssistantOpen={isAssistantOpen}
            onCloseAssistant={() => setIsAssistantOpen(false)}
            onProjectChange={setProjectName}
          />
        );

      // Module 5: AI Learning
      case 'ai-learning':
        return (
          <ModuleDashboardLayout
            data={MODULE_CONTENT['ai-learning']}
            onStart={() => setActiveView('ai-learning-exec')}
            onNavigate={setActiveView}
          />
        );
      case 'ai-learning-exec':
        return (
          <AILearningInterface
            userProfile={{
              name: activeUser.displayName || 'User',
              industry: profile.industry || 'Technology',
              role: profile.governance?.managementRole || 'Manager',
              experienceLevel: 'Intermediate',
              learningGoals: ['GRI', 'SASB', 'TCFD']
            }}
            apiKey={import.meta.env.VITE_GOOGLE_API_KEY || ''}
            onToggleSidebar={setIsSidebarVisible}
          />
        );

      default:
        return <ProfileManager />;
    }
  };

  return (
    <MainLayout
      activeView={activeView}
      onNavigate={handleNavigate}
      userEmail={activeUser.email || undefined}
      userName={activeUser.displayName || undefined}
      onLogout={() => {
        signOut();
        setShowLogin(false);
        setActiveView('profile-manager'); // Reset view
        navigate('/');
      }}
      breadcrumbs={[activeView]}
      isAssistantOpen={isAssistantOpen}
      onToggleAssistant={() => setIsAssistantOpen(!isAssistantOpen)}
      projectName={projectName}
      // Global Assistant Props
      agentService={agentService}
      profile={profile}
      setProfile={setProfile}
      assistantMessages={assistantMessages}
      setAssistantMessages={setAssistantMessages}
      sidebarWidth={sidebarWidth}
      setSidebarWidth={setSidebarWidth}
      showSidebar={isSidebarVisible}
    >
      {renderContent()}
    </MainLayout>
  );
};



const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ModuleProvider>
          <AppContent />
        </ModuleProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;