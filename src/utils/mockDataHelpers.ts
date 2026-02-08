// Mock data helpers for cross-module imports

export const getMockM0Data = () => {
    return {
        companyName: 'TechVision Corp',
        industry: 'Technology',
        sasbIndustry: 'Software & IT Services',
        region: 'Taiwan',
    };
};

export const getMockM1Data = () => {
    return {
        topics: [
            { id: 'm1-1', name: '客戶隱私 data privacy', isMaterial: true },
            { id: 'm1-2', name: '數據安全 data security', isMaterial: true },
            { id: 'm1-3', name: '人才招募與留任', isMaterial: true },
        ]
    };
};

export const getMockM3Data = () => {
    return {
        risks: [
            { id: 'm3-1', name: '碳稅成本增加', type: 'transition' },
            { id: 'm3-2', name: '極端氣候營運中斷', type: 'physical' },
        ]
    };
};
