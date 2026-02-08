import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UnknownItem } from '../../../contexts/ModuleContext';
import { SASBRecommendation } from '../../../agents/m0/types';

// ===== Company Profile Data Types =====
export interface MaterialTopic {
    id: string;
    topic: string;
    relevance: 'high' | 'medium' | 'low';
    source: 'ai' | 'user';
    description?: string;
}

export interface GovernanceInfo {
    boardOversight: string;
    sustainabilityCommittee: string;
    sustainabilityRole: string;
    reportingFrequency: string;
}

export interface CompanyProfileData {
    // Step 0: Basic Info
    companyName: string;
    industry: string;
    region: string[];
    revenueScale: string;
    description: string;

    // Step 1: SASB Classification
    sasbSectors: string[];
    sasbIndustries: string[];
    sasbResponse: SASBRecommendation[] | null;

    // Step 1.5: Sub-Classification (per confirmed industry, supports multi-select)
    sasbSubClassifications: {
        industryCode: string;
        /** All available sub-categories (AI-generated + custom) */
        availableSubCategories: {
            id: string;
            nameTW: string;
            nameEN: string;
            description: string;
            confidence: number;
            isCustom?: boolean;
        }[];
        /** User's selected sub-category IDs (multi-select) */
        selectedSubCategoryIds: string[];
    }[];

    // Step 2: Material Topics
    materialTopics: MaterialTopic[];

    // Step 3: Data Sources
    uploadedDocuments: { name: string; extractedInfo: string }[];
    websiteUrl: string;

    // Step 4: Org Structure
    governance: GovernanceInfo;

    // Step 5-6: Profile
    profileDraft: string;
    profileFinal: string;

    // Gap Tracking
    unknownItems: UnknownItem[];
}

const defaultProfileData: CompanyProfileData = {
    companyName: '',
    industry: '',
    region: [],
    revenueScale: '',
    description: '',
    sasbSectors: [],
    sasbIndustries: [],
    sasbResponse: null,
    sasbSubClassifications: [],
    materialTopics: [],
    uploadedDocuments: [],
    websiteUrl: '',
    governance: {
        boardOversight: '',
        sustainabilityCommittee: '',
        sustainabilityRole: '',
        reportingFrequency: '',
    },
    profileDraft: '',
    profileFinal: '',
    unknownItems: [],
};

// ===== Context Interface =====
interface ProfileContextValue {
    data: CompanyProfileData;
    updateField: <K extends keyof CompanyProfileData>(field: K, value: CompanyProfileData[K]) => void;
    updateNestedField: <K extends keyof CompanyProfileData>(
        field: K,
        nestedField: string,
        value: any
    ) => void;
    addMaterialTopic: (topic: MaterialTopic) => void;
    removeMaterialTopic: (topicId: string) => void;
    addUnknownItem: (item: Omit<UnknownItem, 'id' | 'timestamp'>) => void;
    removeUnknownItem: (id: string) => void;
    resetProfile: () => void;
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

// ===== Provider =====
interface ProfileProviderProps {
    children: ReactNode;
    initialData?: Partial<CompanyProfileData>;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({
    children,
    initialData,
}) => {
    const [data, setData] = useState<CompanyProfileData>({
        ...defaultProfileData,
        ...initialData,
    });

    const updateField = useCallback(<K extends keyof CompanyProfileData>(
        field: K,
        value: CompanyProfileData[K]
    ) => {
        setData((prev) => ({ ...prev, [field]: value }));
    }, []);

    const updateNestedField = useCallback(<K extends keyof CompanyProfileData>(
        field: K,
        nestedField: string,
        value: any
    ) => {
        setData((prev) => ({
            ...prev,
            [field]: {
                ...(prev[field] as any),
                [nestedField]: value,
            },
        }));
    }, []);

    const addMaterialTopic = useCallback((topic: MaterialTopic) => {
        setData((prev) => ({
            ...prev,
            materialTopics: [...prev.materialTopics, topic],
        }));
    }, []);

    const removeMaterialTopic = useCallback((topicId: string) => {
        setData((prev) => ({
            ...prev,
            materialTopics: prev.materialTopics.filter((t) => t.id !== topicId),
        }));
    }, []);

    const addUnknownItem = useCallback((item: Omit<UnknownItem, 'id' | 'timestamp'>) => {
        const newItem: UnknownItem = {
            ...item,
            id: `unknown-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date(),
        };
        setData((prev) => ({
            ...prev,
            unknownItems: [...prev.unknownItems, newItem],
        }));
    }, []);

    const removeUnknownItem = useCallback((id: string) => {
        setData((prev) => ({
            ...prev,
            unknownItems: prev.unknownItems.filter((item) => item.id !== id),
        }));
    }, []);

    const resetProfile = useCallback(() => {
        setData(defaultProfileData);
    }, []);

    return (
        <ProfileContext.Provider
            value={{
                data,
                updateField,
                updateNestedField,
                addMaterialTopic,
                removeMaterialTopic,
                addUnknownItem,
                removeUnknownItem,
                resetProfile,
            }}
        >
            {children}
        </ProfileContext.Provider>
    );
};

// ===== Hook =====
export const useProfile = (): ProfileContextValue => {
    const context = useContext(ProfileContext);
    if (!context) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
};

export default ProfileContext;
