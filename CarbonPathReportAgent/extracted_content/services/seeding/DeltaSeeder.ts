import { projectService } from '../database/projectService';
import { EnhancedCompanyProfileService } from '../EnhancedCompanyProfileService';
import { ProjectMemoryService } from '../ProjectMemoryService';

export class DeltaSeeder {
    static async seedDeltaElectronics() {
        console.log('[DeltaSeeder] Starting seed process...');

        // 1. Create Project
        const project = await projectService.createProject({
            name: 'Delta Electronics (Demo)',
            industry: 'Technology Hardware',
            description: 'Global leader in power and thermal management solutions',
            isActive: true
        });
        console.log('[DeltaSeeder] Project created:', project.id);

        // 2. Create Enhanced Profile
        const profile = EnhancedCompanyProfileService.createProfile({
            companyName: 'Delta Electronics',
            companyNameEn: 'Delta Electronics, Inc.',
            taxId: '23000000',
            foundedYear: 1971,
            employeeRange: '201-500', // Just a demo value, actually much larger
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

        // Force the ID to match project ID for 1:1 mapping if possible, 
        // but EnhancedCompanyProfileService.createProfile generates its own ID.
        // We might need to update the project to link to this profile, or vice versa.
        // However, LearningSetupService looks for profile by ID matching project ID OR by name.
        // Since createProfile makes a random ID, we rely on the "Search by Name" fallback we added!

        console.log('[DeltaSeeder] Profile created:', profile.id);

        // 3. Create Project Memory
        await ProjectMemoryService.updateSummary(project.id!, 'esg', {
            lastUpdated: new Date(),
            status: 'advanced',
            keyIssues: ['Scope 3 Reduction', 'Internal Carbon Pricing']
        });
        console.log('[DeltaSeeder] Memory updated');

        return { projectId: project.id, profileId: profile.id };
    }
}
