import React from 'react';
import { ModuleIntro } from './shared/ModuleIntro';

interface ESGReportIntroProps {
    onStart: () => void;
}

export const ESGReportIntro: React.FC<ESGReportIntroProps> = ({ onStart }) => {
    return (
        <ModuleIntro
            title="ESG 永續報告書編製"
            description="依循 GRI 準則，整合雙重重大性評估。協助您完成從利害關係人議合、重大性議題分析到報告書內容生成的完整流程。"
            icon="fa-file-contract"
            color="teal"
            buttonText="開始編製報告"
            onStart={onStart}
            features={[
                {
                    title: "重大性分析 (Materiality)",
                    description: "識別並評估對公司營運與利害關係人具重大影響的 ESG 議題，自動生成重大性矩陣。",
                    icon: "fa-chart-scatter"
                },
                {
                    title: "GRI 準則對照",
                    description: "內建 GRI 通用準則與行業準則，確保揭露內容符合國際規範。",
                    icon: "fa-book-bookmark"
                },
                {
                    title: "報告書生成",
                    description: "自動彙整各模組數據，一鍵生成結構完整的 ESG 永續報告書草稿。",
                    icon: "fa-file-pen"
                }
            ]}
        />
    );
};
