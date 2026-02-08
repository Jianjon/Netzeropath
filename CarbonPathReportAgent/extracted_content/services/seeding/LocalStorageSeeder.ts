import { EnhancedCompanyProfileService } from '../EnhancedCompanyProfileService';

/**
 * LocalStorage-based seeder for development
 * This allows testing without Firestore permissions
 */
export class LocalStorageSeeder {

    /**
     * Seed Delta Electronics demo data to LocalStorage
     */
    static seedDeltaElectronics() {
        console.log('[LocalStorageSeeder] Starting seed process...');

        try {
            // 1. Create Enhanced Profile in LocalStorage
            const profile = EnhancedCompanyProfileService.createProfile({
                companyName: 'Delta Electronics',
                companyNameEn: 'Delta Electronics, Inc.',
                taxId: '23000000',
                foundedYear: 1971,
                employeeRange: '201-500',
                revenueRange: '500億+',
                listingStatus: 'listed',
                stockCode: '2308',
                sasbSector: 'Technology & Communications',
                sasbIndustry: 'Hardware',
                businessDescription: 'Delta, founded in 1971, is a global provider of power and thermal management solutions.',
                productCategories: ['Power Electronics', 'Automation', 'Infrastructure'],
                esgStatus: {
                    hasSustainabilityReport: true,
                    hasCarbonInventory: true,
                    hasNetZeroTarget: true,
                    hasEsgDepartment: true,
                    mainChallenges: ['Supply Chain Emissions', 'Product Energy Efficiency']
                },
                energyProfile: {
                    hasHighEnergyProcess: true,
                    mainEnergyTypes: ['Electricity'],
                    hasRenewableEnergy: true
                },
                tags: ['EV Charging', 'Green Building', 'Renewable Energy']
            });

            console.log('[LocalStorageSeeder] Profile created in LocalStorage:', profile.id);

            // 2. Create a mock "active project" reference in LocalStorage
            const mockProject = {
                id: profile.id, // Use same ID for simplicity
                name: 'Delta Electronics ESG Project',
                industry: 'Technology Hardware',
                description: 'Comprehensive ESG and sustainability initiative',
                isActive: true,
                createdAt: new Date().toISOString(),
                userId: 'dev-user'
            };

            localStorage.setItem('activeProject', JSON.stringify(mockProject));
            localStorage.setItem(`project_${mockProject.id}`, JSON.stringify(mockProject));

            console.log('[LocalStorageSeeder] Mock project created:', mockProject.id);

            // 3. Create mock project memory
            const mockMemory = {
                projectId: mockProject.id,
                esg: {
                    lastUpdated: new Date().toISOString(),
                    status: 'advanced',
                    keyIssues: ['Scope 3 Reduction', 'Internal Carbon Pricing']
                },
                activityLogs: [
                    {
                        timestamp: new Date().toISOString(),
                        action: 'Project Created',
                        details: 'Initial setup for Delta Electronics'
                    }
                ]
            };

            localStorage.setItem(`projectMemory_${mockProject.id}`, JSON.stringify(mockMemory));

            console.log('[LocalStorageSeeder] Seed complete!');

            return {
                success: true,
                projectId: mockProject.id,
                profileId: profile.id,
                message: '已成功建立 Delta Electronics 範例資料到 LocalStorage'
            };

        } catch (error) {
            console.error('[LocalStorageSeeder] Seed failed:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : '未知錯誤'
            };
        }
    }

    /**
     * Get active project from LocalStorage
     */
    static getActiveProject() {
        try {
            const projectData = localStorage.getItem('activeProject');
            if (projectData) {
                return JSON.parse(projectData);
            }
            return null;
        } catch (error) {
            console.error('[LocalStorageSeeder] Failed to get active project:', error);
            return null;
        }
    }

    /**
     * Clear all seeded data
     */
    static clearSeedData() {
        const keysToRemove = [
            'activeProject',
            'project_',
            'projectMemory_'
        ];

        const allKeys = Object.keys(localStorage);
        allKeys.forEach(key => {
            if (keysToRemove.some(prefix => key.startsWith(prefix))) {
                localStorage.removeItem(key);
            }
        });

        console.log('[LocalStorageSeeder] Seed data cleared');
    }
}
