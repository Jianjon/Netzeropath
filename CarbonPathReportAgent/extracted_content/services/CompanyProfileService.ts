import { CompanyIndustryProfile } from './IndustryClassification';

const STORAGE_KEY = 'netzeropath_company_profiles';

export class CompanyProfileService {
    // Get all profiles
    static getProfiles(): CompanyIndustryProfile[] {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];

        try {
            const profiles = JSON.parse(stored);
            return profiles.map((p: any) => ({
                ...p,
                createdAt: new Date(p.createdAt),
                updatedAt: new Date(p.updatedAt)
            }));
        } catch {
            return [];
        }
    }

    // Get active profile
    static getActiveProfile(): CompanyIndustryProfile | null {
        const profiles = this.getProfiles();
        return profiles.find(p => p.isActive) || null;
    }

    // Add new profile
    static addProfile(data: {
        companyName: string;
        sector: string;
        industry: string;
    }): CompanyIndustryProfile {
        const profiles = this.getProfiles();

        const newProfile: CompanyIndustryProfile = {
            id: Date.now().toString(),
            companyName: data.companyName,
            sector: data.sector,
            industry: data.industry,
            createdAt: new Date(),
            updatedAt: new Date(),
            isActive: profiles.length === 0 // First profile is active by default
        };

        profiles.push(newProfile);
        this.saveProfiles(profiles);
        return newProfile;
    }

    // Set active profile
    static setActiveProfile(id: string): void {
        const profiles = this.getProfiles();
        const updated = profiles.map(p => ({
            ...p,
            isActive: p.id === id,
            updatedAt: p.id === id ? new Date() : p.updatedAt
        }));
        this.saveProfiles(updated);
    }

    // Update profile
    static updateProfile(id: string, data: Partial<CompanyIndustryProfile>): void {
        const profiles = this.getProfiles();
        const updated = profiles.map(p =>
            p.id === id
                ? { ...p, ...data, updatedAt: new Date() }
                : p
        );
        this.saveProfiles(updated);
    }

    // Delete profile
    static deleteProfile(id: string): void {
        const profiles = this.getProfiles();
        const filtered = profiles.filter(p => p.id !== id);

        // If deleted profile was active, set first profile as active
        if (profiles.find(p => p.id === id)?.isActive && filtered.length > 0) {
            filtered[0].isActive = true;
        }

        this.saveProfiles(filtered);
    }

    // Save profiles to localStorage
    private static saveProfiles(profiles: CompanyIndustryProfile[]): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    }

    // Clear all profiles (for testing)
    static clearAll(): void {
        localStorage.removeItem(STORAGE_KEY);
    }
}
