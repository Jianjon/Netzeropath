import React from 'react';
import { ModuleIntro } from './shared/ModuleIntro';

interface SBTiIntroProps {
    onStart: () => void;
}

export const SBTiIntro: React.FC<SBTiIntroProps> = ({ onStart }) => {
    return (
        <ModuleIntro
            title="SBTi 科學基礎減碳目標模擬器"
            description="協助企業設定符合巴黎協定 1.5°C 路徑的科學減碳目標。內建 SDA 方法學與絕對減量法，自動生成目標提交表單。"
            icon="fa-bullseye"
            color="cyan"
            buttonText="設定科學減碳目標"
            onStart={onStart}
            features={[
                {
                    title: "減碳目標模擬",
                    description: "選擇目標路徑（如 1.5°C），系統自動計算近期與長期減碳目標值。",
                    icon: "fa-chart-line"
                },
                {
                    title: "SDA 工具整合",
                    description: "內建產業脫碳方法學 (Sectoral Decarbonization Approach)，適用於特定高碳排產業。",
                    icon: "fa-industry"
                },
                {
                    title: "路徑可視化",
                    description: "動態圖表展示減碳路徑與實際排放的差距，協助管理者即時監控進度。",
                    icon: "fa-timeline"
                }
            ]}
        />
    );
};
