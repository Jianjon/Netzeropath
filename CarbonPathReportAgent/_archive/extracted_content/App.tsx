import React, { useState, useMemo, useEffect } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Header } from './components/Header';
import { TCFDSimulator } from './components/TCFDSimulatorWrapper';
import { TCFDWizardProvider } from './contexts/TCFDWizardContext';
import { TCFDWizard } from './components/TCFD/TCFDWizard';
import { IFRSS2Wizard } from './components/IFRSS2/IFRSS2Wizard';
import { IFRSS2Simulator } from './components/IFRSS2SimulatorWrapper';
import { ESGReportSimulator } from './components/ESGReportSimulator';
import { SASBSimulator } from './components/SASBSimulator';
import { SBTiSimulator } from './components/SBTiSimulator';
import { CarbonManagementSimulator } from './components/CarbonManagementSimulator';
import { IFRSS1Intro } from './components/IFRSS1Intro';
import { IFRSS1Simulator } from './components/IFRSS1Simulator';
import { ProfileManager } from './components/ProfileManager';
import { AILearningInterface } from './components/AIConsultant/AILearningInterface';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LoginPage } from './components/Auth/LoginPage';
import { LandingPage } from './components/LandingPage';
import { TCFDAgentService } from './services/TCFDAgentService';
import { EnhancedCompanyProfileService } from './services/EnhancedCompanyProfileService';
import { UnderDevelopmentPage } from './components/shared/UnderDevelopmentPage';
import { ModuleDashboardLayout } from './components/shared/ModuleDashboardLayout';
import { MODULE_CONTENT } from './data/moduleContent';
import { CarbonInventoryLayout } from './components/CarbonManagement/CarbonInventoryLayout';
import { CarbonInventoryDashboard } from './components/CarbonManagement/CarbonInventoryDashboard';

import { Scope12Orchestrator } from './components/CarbonManagement/Scope12/Scope12Orchestrator';
import { Scope12Layout } from './components/CarbonManagement/Scope12/Scope12Layout';
import type { View } from './types';

// Shared Profile State (for AI Context) - moved outside component to prevent re-creation
const defaultProfile = {
  industry: '',
  revenue: '',
  regions: [],
  valueChain: [],
  timeHorizons: { short: '1-3 years', medium: '3-10 years', long: '10+ years' },
  governance: { boardOversight: '', managementRole: '', reportingFrequency: '' },
  memo: ''
};

const AppContent: React.FC = () => {
  const { user, loading, signOut } = useAuth();
  const [activeView, setActiveView] = useState<View>('profile-manager');
  const navigate = useNavigate();
  const [showLogin, setShowLogin] = useState(false);

  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [projectName, setProjectName] = useState<string | undefined>(undefined);

  const [profile, setProfile] = useState<any>(defaultProfile);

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
        setProfile(defaultProfile);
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

  // Show landing page or login page if not authenticated
  // Show landing page or login page if not authenticated
  // TEMPORARY BYPASS FOR DEBUGGING
  /*
  if (!user) {
    if (showLogin) {
      return <LoginPage />;
    }
    return <LandingPage onGetStarted={() => setShowLogin(true)} />;
  }
  */

  const activeUser = user || { email: 'test@example.com', displayName: 'Test User' };

  const handleNavigate = (view: View) => {
    setActiveView(view);
    navigate('/' + view);
  };

  // Global Assistant State
  const [assistantMessages, setAssistantMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [sidebarWidth, setSidebarWidth] = useState(400);

  const renderContent = () => {
    console.log('Current activeView:', activeView);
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
              onStart={() => handleNavigate('carbon-inventory-scope12-exec')}
            />
          </Scope12Layout>
        );

      case 'carbon-inventory-scope12-exec':
        return (
          <Scope12Layout>
            <Scope12Orchestrator onBack={() => handleNavigate('carbon-inventory')} />
          </Scope12Layout>
        );

      case 'carbon-inventory-scope3-iso':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-inventory-scope3-iso']} onNavigate={handleNavigate} />;
      case 'carbon-inventory-scope3-ghg':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-inventory-scope3-ghg']} onNavigate={handleNavigate} />;
      case 'carbon-inventory-verification':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-inventory-verification']} onNavigate={handleNavigate} />;

      case 'carbon-footprint':
        console.log('Rendering Carbon Footprint ModuleDashboardLayout');
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-footprint']} onNavigate={handleNavigate} />;
      case 'carbon-footprint-product':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-footprint-product']} onNavigate={handleNavigate} />;
      case 'carbon-footprint-service':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-footprint-service']} onNavigate={handleNavigate} />;
      case 'sbti':
        return <ModuleDashboardLayout data={MODULE_CONTENT['sbti']} onNavigate={handleNavigate} />;
      case 'carbon-reduction':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-reduction']} onNavigate={handleNavigate} />;
      case 'carbon-neutrality':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-neutrality']} onNavigate={handleNavigate} />;
      case 'carbon-fee':
        return <ModuleDashboardLayout data={MODULE_CONTENT['carbon-fee']} onNavigate={handleNavigate} />;
      case 'cbam':
        return <ModuleDashboardLayout data={MODULE_CONTENT['cbam']} onNavigate={handleNavigate} />;

      // Module 2: ESG Report
      case 'esg-report': // Fallback
      case 'esg-report-group': // Fallback
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-report-group']} onNavigate={handleNavigate} />;
      case 'esg-materiality':
        return (
          <ModuleDashboardLayout
            data={MODULE_CONTENT['esg-materiality']}
            onStart={() => handleNavigate('esg-materiality-simulator')}
            onNavigate={handleNavigate}
          />
        );
      case 'esg-materiality-simulator':
        return <ESGReportSimulator />;

      // Module 2.2: Environment
      case 'esg-environment':
        // Add generic dashboard for environment
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-environment-energy']} onNavigate={handleNavigate} />; // Temporary fallback or create new data
      case 'esg-environment-energy':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-environment-energy']} onNavigate={handleNavigate} />;
      case 'esg-environment-water':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-environment-water']} onNavigate={handleNavigate} />;
      case 'esg-environment-waste':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-environment-waste']} onNavigate={handleNavigate} />;
      case 'esg-environment-bio':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-environment-bio']} onNavigate={handleNavigate} />;

      // Module 2.3: Social
      case 'esg-social':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-social-workplace']} onNavigate={handleNavigate} />; // Temporary fallback
      case 'esg-social-workplace':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-social-workplace']} onNavigate={handleNavigate} />;
      case 'esg-social-human-rights':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-social-human-rights']} onNavigate={handleNavigate} />;
      case 'esg-social-participation':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-social-participation']} onNavigate={handleNavigate} />;
      case 'esg-social-product':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-social-product']} onNavigate={handleNavigate} />;

      // Module 2.4: Governance
      case 'esg-governance':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-governance-corporate']} onNavigate={handleNavigate} />; // Temporary fallback
      case 'esg-governance-corporate':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-governance-corporate']} onNavigate={handleNavigate} />;
      case 'esg-governance-supply-chain':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-governance-supply-chain']} onNavigate={handleNavigate} />;
      case 'esg-governance-economic':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-governance-economic']} onNavigate={handleNavigate} />;

      case 'esg-performance':
        return <ModuleDashboardLayout data={MODULE_CONTENT['esg-performance']} onNavigate={handleNavigate} />;

      // Module 3: Sustainability Standards
      case 'sustainability-standards': // Add parent route
        return <ModuleDashboardLayout data={MODULE_CONTENT['sasb']} onNavigate={handleNavigate} />; // Use 'sasb' data for now as it covers SASB+S1
      case 'sasb':
        return <ModuleDashboardLayout data={MODULE_CONTENT['sasb']} onNavigate={handleNavigate} />;
      case 'ifrs-s1':
        return <IFRSS1Intro onStart={() => handleNavigate('ifrs-s1-simulator')} />;
      case 'ifrs-s1-simulator':
        return <IFRSS1Simulator />;

      // Module 4: Climate Disclosure
      case 'climate-disclosure':
        return <ModuleDashboardLayout data={MODULE_CONTENT['climate-disclosure']} onNavigate={handleNavigate} />;

      // Module 4: TCFD + IFRS S2
      case 'tcfd':
        return (
          <ModuleDashboardLayout
            data={MODULE_CONTENT['tcfd']}
            onStart={() => handleNavigate('tcfd-wizard')}
            onNavigate={handleNavigate}
          />
        );
      case 'tcfd-wizard':
        return (
          <TCFDWizardProvider initialProfile={profile} agentService={agentService}>
            <TCFDWizard
              isAssistantOpen={isAssistantOpen}
              onCloseAssistant={() => setIsAssistantOpen(false)}
              onProjectChange={setProjectName}
            />
          </TCFDWizardProvider>
        );

      case 'ifrs-s2':
        return (
          <ModuleDashboardLayout
            data={MODULE_CONTENT['ifrs-s2']}
            onStart={() => setActiveView('ifrs-s2-wizard')}
            onNavigate={setActiveView}
          />
        );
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
        return <ModuleDashboardLayout data={MODULE_CONTENT['ai-learning']} onNavigate={setActiveView} />;

      default:
        return <ProfileManager />;
    }
  };

  return (
    <MainLayout
      activeView={activeView}
      onNavigate={setActiveView}
      userEmail={activeUser.email || undefined}
      userName={activeUser.displayName || undefined}
      onLogout={signOut}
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
    >
      {renderContent()}
    </MainLayout>
  );
};



const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;