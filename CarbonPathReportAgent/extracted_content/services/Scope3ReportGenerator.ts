import { Scope3Category, Scope3EmissionEntry, Scope3Standard } from '../components/CarbonManagement/Scope3/types';
import { ProjectMemoryService } from './ProjectMemoryService';

export class Scope3ReportGenerator {

    static async generateReport(
        projectId: string,
        standard: Scope3Standard,
        categories: Scope3Category[],
        entries: Scope3EmissionEntry[]
    ): Promise<string> {
        // 1. Fetch Scope 1 & 2 Data
        const carbonData = await ProjectMemoryService.getCarbonData(projectId);
        const scope1Total = carbonData?.scope1?.totalEmissions || 0;
        const scope2Total = carbonData?.scope2?.totalEmissions || 0;

        // 2. Calculate Scope 3 Total
        const scope3Total = entries.reduce((sum, e) => sum + e.totalEmissions, 0);
        const totalEmissions = scope1Total + scope2Total + scope3Total;

        // 3. Generate Header
        let report = `# 溫室氣體盤查報告 (範疇三)\n\n`;
        report += `**標準**: ${standard === 'ISO' ? 'ISO 14064-1:2018' : 'GHG Protocol'}\n`;
        report += `**日期**: ${new Date().toLocaleDateString()}\n\n`;

        // 4. Executive Summary
        report += `## 1. 排放總結 (Executive Summary)\n\n`;
        report += `本年度溫室氣體總排放量為 **${totalEmissions.toFixed(3)} tCO2e**。\n\n`;

        report += `| 範疇 (Scope) | 排放量 (tCO2e) | 佔比 (%) |\n`;
        report += `|---|---|---|\n`;
        report += `| Scope 1 | ${scope1Total.toFixed(3)} | ${((scope1Total / totalEmissions) * 100 || 0).toFixed(1)}% |\n`;
        report += `| Scope 2 | ${scope2Total.toFixed(3)} | ${((scope2Total / totalEmissions) * 100 || 0).toFixed(1)}% |\n`;
        report += `| Scope 3 | ${scope3Total.toFixed(3)} | ${((scope3Total / totalEmissions) * 100 || 0).toFixed(1)}% |\n\n`;

        // 5. Scope 3 Breakdown
        report += `## 2. 範疇三排放細項 (Scope 3 Breakdown)\n\n`;

        // Group entries by category
        const entriesByCategory: { [key: string]: Scope3EmissionEntry[] } = {};
        entries.forEach(e => {
            if (!entriesByCategory[e.categoryId]) entriesByCategory[e.categoryId] = [];
            entriesByCategory[e.categoryId].push(e);
        });

        const relevantCategories = categories.filter(c =>
            standard === 'ISO' ? ((c.significanceTotal || 0) >= 12 || c.isRelevant) : c.isRelevant
        );

        relevantCategories.forEach(cat => {
            const catEntries = entriesByCategory[cat.id] || [];
            const catTotal = catEntries.reduce((sum, e) => sum + e.totalEmissions, 0);

            report += `### ${standard === 'ISO' ? cat.isoCategory : cat.ghgCategory} - ${cat.name}\n`;
            report += `**總排放量**: ${catTotal.toFixed(3)} kgCO2e\n\n`;

            if (catEntries.length > 0) {
                report += `| 排放源 | 活動數據 | 單位 | 排放係數 | 計算方法 | 排放量 (kgCO2e) |\n`;
                report += `|---|---|---|---|---|---|\n`;
                catEntries.forEach(e => {
                    report += `| ${e.sourceName} | ${e.activityData} | ${e.unit} | ${e.emissionFactor} | ${e.methodology} | ${e.totalEmissions.toFixed(3)} |\n`;
                });
                report += `\n`;
            } else {
                report += `*無排放數據*\n\n`;
            }
        });

        // 6. Exclusions (ISO only)
        if (standard === 'ISO') {
            report += `## 3. 排除項目說明 (Exclusions)\n\n`;
            const excludedCategories = categories.filter(c => !c.isRelevant && (c.significanceTotal || 0) < 12);
            if (excludedCategories.length > 0) {
                report += `| 類別 | 排除理由 |\n`;
                report += `|---|---|\n`;
                excludedCategories.forEach(c => {
                    report += `| ${c.isoCategory} - ${c.name} | ${c.justification || '未提供理由'} |\n`;
                });
            } else {
                report += `無排除項目。\n`;
            }
            report += `\n`;
        }

        // 7. Significance Assessment (ISO only)
        if (standard === 'ISO') {
            report += `## 4. 重大性評估結果 (Significance Assessment)\n\n`;
            report += `| 類別 | 規模 | 影響力 | 風險 | 利害關係人 | 總分 | 判定 |\n`;
            report += `|---|---|---|---|---|---|---|\n`;
            categories.filter(c => c.isRelevant).forEach(c => {
                const s = c.significanceScores || { magnitude: 0, influence: 0, risk: 0, stakeholder: 0 };
                const total = c.significanceTotal || 0;
                const isSig = total >= 12 ? '重大' : '非重大';
                report += `| ${c.isoCategory} | ${s.magnitude} | ${s.influence} | ${s.risk} | ${s.stakeholder} | ${total} | ${isSig} |\n`;
            });
            report += `\n`;
        }

        // ---------------------------------------------------------
        // Feature 6: Audit Trail Generation (Scope 3 Calculation Manual)
        // ---------------------------------------------------------
        report += `## ${standard === 'ISO' ? '5' : '3'}. 詳細計算說明書與審計鏈 (Detailed Audit Trail)\n\n`;
        report += `本章節提供每筆數據的詳細計算過程、係數來源與數據品質標記，供第三方查證使用。\n\n`;

        relevantCategories.forEach(cat => {
            const catEntries = entriesByCategory[cat.id] || [];
            if (catEntries.length === 0) return;

            report += `### ${standard === 'ISO' ? cat.isoCategory : cat.ghgCategory} - ${cat.name}\n`;

            catEntries.forEach((e, idx) => {
                const isSpend = e.methodology === 'Spend-based';
                const formula = isSpend
                    ? `排放量 (${e.totalEmissions.toFixed(3)}) = 金額 (${e.spendAmount}) × 係數 (${e.emissionFactor})`
                    : `排放量 (${e.totalEmissions.toFixed(3)}) = 活動數據 (${e.activityData} ${e.unit}) × 係數 (${e.emissionFactor})`;

                const factorSource = e.isEstimated
                    ? 'AI 推估 (基於產業平均)'
                    : (isSpend ? 'EPA EEIO (2020)' : '自訂係數');

                report += `**項目 #${idx + 1}: ${e.sourceName}**\n`;
                report += `- **計算方法**: ${e.methodology === 'Spend-based' ? '支出法 (Spend-based)' : '平均數據法 (Average-data)'}\n`;
                report += `- **計算公式**: ${formula}\n`;
                report += `- **排放係數來源**: ${factorSource}\n`;

                if (e.isEstimated) {
                    report += `- **⚠️ 數據註記**: 此數據由 AI 自動補值 (High Confidence Imputation)\n`;
                }
                if (e.notes) {
                    report += `- **備註**: ${e.notes}\n`;
                }

                // Add separator except for last item
                if (idx < catEntries.length - 1) report += `\n---\n\n`;
                else report += `\n`;
            });
            report += `\n`;
        });

        report += `\n---\n*Report generated by NetZeroPath ESGxAgent on ${new Date().toLocaleDateString()}*`;

        return report;
    }
}
