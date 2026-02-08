import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { TCFDData, SASBData, IFRSS2Data, IFRSS1Data, MappingResult } from './types';
import { TCFDMapper } from './TCFDMapper';
import { SASBMapper } from './SASBMapper';
import { SASBToS1Mapper } from './SASBToS1Mapper';
import { AgentRole } from '@/types';

const migrationAgentConfig: AgentConfig = {
    role: 'migration-specialist' as AgentRole,
    name: '資料遷移專家',
    description: '負責將不同標準的永續資料整合遷移至 IFRS S1/S2',
    systemPrompt: `# 身份設定
你是資料遷移專家，專精於：
- 分析 TCFD 與 SASB 數據結構
- 識別與 IFRS S1/S2 的對應關係
- 合成與優化遷移後的內容

# 核心任務
將 TCFD 和 SASB 的數據遷移並整合出一份完整的 IFRS 草稿。當遇到數據缺口時，請明確標示。`,
    temperature: 0.1, // Low temperature for deterministic behavior
};

export class DataMigrationAgent extends BaseAgent {
    constructor(apiKey: string) {
        super(migrationAgentConfig, apiKey);
    }

    /**
     * Migrate data to IFRS S2 (Climate)
     */
    async migrateToS2(tcfdData?: TCFDData, sasbData?: SASBData): Promise<{
        s2Data: Partial<IFRSS2Data>;
        report: string;
    }> {
        const results: MappingResult[] = [];
        let mergedS2Data: Partial<IFRSS2Data> = {
            metrics: { ghgEmissions: { scope1: 0, scope2: 0, scope3: 0 }, industryMetrics: [] },
            strategy: { climateRisks: [], climateOpportunities: [] },
            governance: { bodyInfo: '', managementResponsibility: '' }
        };

        // 1. Deterministic Mapping
        if (tcfdData) {
            const tcfdResult = TCFDMapper.mapToS2(tcfdData);
            results.push(tcfdResult);
            // Safe cast as we know tcfdResult.mappedData is S2
            mergedS2Data = { ...mergedS2Data, ...(tcfdResult.mappedData as Partial<IFRSS2Data>) };
        }

        if (sasbData) {
            const sasbResult = SASBMapper.mapToS2(sasbData);
            results.push(sasbResult);
            // Merge Metrics specialized logic
            const s2Mapped = sasbResult.mappedData as Partial<IFRSS2Data>;
            if (s2Mapped.metrics?.industryMetrics) {
                mergedS2Data.metrics!.industryMetrics = [
                    ...(mergedS2Data.metrics!.industryMetrics || []),
                    ...s2Mapped.metrics!.industryMetrics
                ];
            }
        }

        // 2. AI Synthesis for Gaps
        const synthesisPrompt = `
請分析以下遷移至 IFRS S2 (氣候) 的結果並生成報告：

## 資料來源
- TCFD: ${tcfdData ? '有' : '無'}
- SASB: ${sasbData ? '有' : '無'}

## 遷移摘要
${results.map(r => `- 從 ${r.source} 遷移，信心度 ${r.confidence}，缺口: ${r.gaps.join(', ')}`).join('\n')}

請生成一段約 100 字的總結，說明整合後的 IFRS S2 資料完整度。
`;

        const report = await geminiService.generate(synthesisPrompt, this.systemPrompt); // Fixed method name

        return {
            s2Data: mergedS2Data,
            report: report
        };
    }

    /**
     * Migrate data to IFRS S1 (General Requirements)
     */
    async migrateToS1(sasbData: SASBData): Promise<{
        s1Data: Partial<IFRSS1Data>;
        report: string;
    }> {
        const mappingResult = SASBToS1Mapper.mapToS1(sasbData);
        const s1Data = mappingResult.mappedData as Partial<IFRSS1Data>;

        const synthesisPrompt = `
請分析以下遷移至 IFRS S1 (一般要求) 的結果並生成報告：

## 資料來源
- SASB: 有 (5大面向)

## 遷移摘要
- 從 SASB 遷移至 IFRS S1
- 信心度: ${mappingResult.confidence}
- 缺口: ${mappingResult.gaps.join(', ')}

請生成一段約 100 字的總結，說明如何將 SASB 的五大面向數據轉化為 IFRS S1 的四大支柱架構，並指出需要使用戶補充的治理或風險管理流程細節。
`;

        const report = await geminiService.generate(synthesisPrompt, this.systemPrompt);

        return {
            s1Data,
            report
        };
    }
}
