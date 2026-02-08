import { EnhancedCompanyProfile, calculateCompleteness, assessDataQuality } from '../types/CompanyProfile';

const STORAGE_KEY = 'netzeropath_enhanced_profiles';
const ACTIVE_PROFILE_KEY = 'netzeropath_active_profile_id';

export class EnhancedCompanyProfileService {
    // Get all profiles
    static getProfiles(): EnhancedCompanyProfile[] {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];

        try {
            const profiles = JSON.parse(stored);
            return profiles.map((p: any) => ({
                ...p,
                createdAt: new Date(p.createdAt),
                updatedAt: new Date(p.updatedAt),
                dataSources: {
                    ...p.dataSources,
                    uploadedFiles: p.dataSources?.uploadedFiles?.map((f: any) => ({
                        ...f,
                        uploadedAt: new Date(f.uploadedAt)
                    })),
                    aiExtractedData: p.dataSources?.aiExtractedData ? {
                        ...p.dataSources.aiExtractedData,
                        extractedAt: new Date(p.dataSources.aiExtractedData.extractedAt)
                    } : undefined
                }
            }));
        } catch {
            return [];
        }
    }

    // Get active profile
    static getActiveProfile(): EnhancedCompanyProfile | null {
        const activeId = localStorage.getItem(ACTIVE_PROFILE_KEY);
        if (!activeId) return null;

        const profiles = this.getProfiles();
        return profiles.find(p => p.id === activeId) || null;
    }

    // Get profile by ID
    static getProfileById(id: string): EnhancedCompanyProfile | null {
        const profiles = this.getProfiles();
        return profiles.find(p => p.id === id) || null;
    }

    // Create new profile
    static createProfile(data: Partial<EnhancedCompanyProfile>): EnhancedCompanyProfile {
        const profiles = this.getProfiles();

        const newProfile: EnhancedCompanyProfile = {
            id: Date.now().toString(),
            companyName: data.companyName || '',
            companyNameEn: data.companyNameEn,
            taxId: data.taxId,
            foundedYear: data.foundedYear,
            employeeRange: data.employeeRange || '1-50',
            revenueRange: data.revenueRange || '<1億',
            listingStatus: data.listingStatus || 'private',
            stockCode: data.stockCode,

            sasbSector: data.sasbSector || '',
            sasbIndustry: data.sasbIndustry || '',
            businessDescription: data.businessDescription || '',
            productCategories: data.productCategories || [],
            valueChainPosition: data.valueChainPosition || [],

            orgType: data.orgType || 'single',
            parentCompany: data.parentCompany,
            subsidiaries: data.subsidiaries || [],
            locations: data.locations || [],

            facilities: data.facilities || [],
            energyProfile: data.energyProfile || {
                hasHighEnergyProcess: false,
                mainEnergyTypes: [],
                hasRenewableEnergy: false
            },
            transportProfile: data.transportProfile || {
                hasOwnFleet: false,
                internationalLogistics: false
            },

            supplyChain: data.supplyChain || {
                upstream: [],
                productionMode: 'inhouse',
                downstream: [],
                customerType: []
            },

            esgStatus: data.esgStatus || {
                hasSustainabilityReport: false,
                hasCarbonInventory: false,
                hasNetZeroTarget: false,
                hasEsgDepartment: false,
                mainChallenges: []
            },

            dataSources: data.dataSources || {},

            profileCompleteness: 0,
            dataQuality: 'low',
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: data.createdBy,
            isActive: profiles.length === 0,
            tags: data.tags || []
        };

        // Calculate completeness and quality
        newProfile.profileCompleteness = calculateCompleteness(newProfile);
        newProfile.dataQuality = assessDataQuality(newProfile);

        profiles.push(newProfile);
        this.saveProfiles(profiles);

        // Set as active if it's the first profile
        if (profiles.length === 1) {
            this.setActiveProfile(newProfile.id);
        }

        return newProfile;
    }

    // Update profile
    static updateProfile(id: string, data: Partial<EnhancedCompanyProfile>): EnhancedCompanyProfile | null {
        const profiles = this.getProfiles();
        const index = profiles.findIndex(p => p.id === id);

        if (index === -1) return null;

        const updated = {
            ...profiles[index],
            ...data,
            id: profiles[index].id, // Ensure ID doesn't change
            createdAt: profiles[index].createdAt,
            updatedAt: new Date()
        };

        // Recalculate completeness and quality
        updated.profileCompleteness = calculateCompleteness(updated);
        updated.dataQuality = assessDataQuality(updated);

        profiles[index] = updated;
        this.saveProfiles(profiles);

        return updated;
    }

    // Set active profile
    static setActiveProfile(id: string): void {
        const profiles = this.getProfiles();
        const exists = profiles.some(p => p.id === id);

        if (exists) {
            localStorage.setItem(ACTIVE_PROFILE_KEY, id);

            // Update isActive flag
            const updated = profiles.map(p => ({
                ...p,
                isActive: p.id === id,
                updatedAt: p.id === id ? new Date() : p.updatedAt
            }));
            this.saveProfiles(updated);
        }
    }

    // Delete profile
    static deleteProfile(id: string): void {
        const profiles = this.getProfiles();
        const filtered = profiles.filter(p => p.id !== id);

        // If deleted profile was active, set first profile as active
        const wasActive = profiles.find(p => p.id === id)?.isActive;
        if (wasActive && filtered.length > 0) {
            filtered[0].isActive = true;
            localStorage.setItem(ACTIVE_PROFILE_KEY, filtered[0].id);
        } else if (filtered.length === 0) {
            localStorage.removeItem(ACTIVE_PROFILE_KEY);
        }

        this.saveProfiles(filtered);
    }

    // Add data source (website URL)
    static addWebsiteSource(id: string, url: string): void {
        const profile = this.getProfileById(id);
        if (!profile) return;

        this.updateProfile(id, {
            dataSources: {
                ...profile.dataSources,
                website: url
            }
        });
    }

    // Add uploaded file
    static addUploadedFile(id: string, file: { name: string; url: string; type: string }): void {
        const profile = this.getProfileById(id);
        if (!profile) return;

        const existingFiles = profile.dataSources.uploadedFiles || [];
        this.updateProfile(id, {
            dataSources: {
                ...profile.dataSources,
                uploadedFiles: [
                    ...existingFiles,
                    { ...file, uploadedAt: new Date() }
                ]
            }
        });
    }

    // Add AI extracted data
    static addAIExtractedData(
        id: string,
        source: 'website' | 'document' | 'description',
        data: any,
        confidence: number
    ): void {
        const profile = this.getProfileById(id);
        if (!profile) return;

        this.updateProfile(id, {
            dataSources: {
                ...profile.dataSources,
                aiExtractedData: {
                    source,
                    extractedAt: new Date(),
                    confidence,
                    data
                }
            }
        });
    }

    // Search profiles
    static searchProfiles(query: string): EnhancedCompanyProfile[] {
        const profiles = this.getProfiles();
        const lowerQuery = query.toLowerCase();

        return profiles.filter(p =>
            p.companyName.toLowerCase().includes(lowerQuery) ||
            p.companyNameEn?.toLowerCase().includes(lowerQuery) ||
            p.sasbIndustry.toLowerCase().includes(lowerQuery) ||
            p.businessDescription.toLowerCase().includes(lowerQuery) ||
            p.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
        );
    }

    // Filter profiles by criteria
    static filterProfiles(criteria: {
        sector?: string;
        orgType?: string;
        employeeRange?: string;
        hasEsgReport?: boolean;
        dataQuality?: 'low' | 'medium' | 'high';
    }): EnhancedCompanyProfile[] {
        const profiles = this.getProfiles();

        return profiles.filter(p => {
            if (criteria.sector && p.sasbSector !== criteria.sector) return false;
            if (criteria.orgType && p.orgType !== criteria.orgType) return false;
            if (criteria.employeeRange && p.employeeRange !== criteria.employeeRange) return false;
            if (criteria.hasEsgReport !== undefined && p.esgStatus.hasSustainabilityReport !== criteria.hasEsgReport) return false;
            if (criteria.dataQuality && p.dataQuality !== criteria.dataQuality) return false;
            return true;
        });
    }

    // Export profile as JSON
    static exportProfile(id: string): string {
        const profile = this.getProfileById(id);
        if (!profile) return '';
        return JSON.stringify(profile, null, 2);
    }

    // Import profile from JSON
    static importProfile(jsonString: string): EnhancedCompanyProfile | null {
        try {
            const data = JSON.parse(jsonString);
            return this.createProfile(data);
        } catch {
            return null;
        }
    }

    // Save profiles to localStorage
    private static saveProfiles(profiles: EnhancedCompanyProfile[]): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    }

    // Clear all profiles (for testing)
    static clearAll(): void {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(ACTIVE_PROFILE_KEY);
    }

    // Get statistics
    static getStatistics() {
        const profiles = this.getProfiles();
        return {
            total: profiles.length,
            bySector: profiles.reduce((acc, p) => {
                acc[p.sasbSector] = (acc[p.sasbSector] || 0) + 1;
                return acc;
            }, {} as Record<string, number>),
            byDataQuality: profiles.reduce((acc, p) => {
                acc[p.dataQuality] = (acc[p.dataQuality] || 0) + 1;
                return acc;
            }, {} as Record<string, number>),
            averageCompleteness: profiles.reduce((sum, p) => sum + p.profileCompleteness, 0) / profiles.length || 0
        };
    }
}
