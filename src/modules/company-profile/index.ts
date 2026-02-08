// M0 Company Profile Module Exports

// Legacy Page (for backwards compatibility)
export { default as CompanyProfilePage } from './pages/CompanyProfilePage';

// New Wizard UI
export { ProfileWizard } from './ProfileWizard';
export { ProfileProvider, useProfile } from './context/ProfileContext';

// Re-export types
export type { CompanyProfileData, MaterialTopic, GovernanceInfo } from './context/ProfileContext';

