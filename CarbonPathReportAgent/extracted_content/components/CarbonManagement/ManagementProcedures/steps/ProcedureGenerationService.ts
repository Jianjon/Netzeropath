import { ProcedureData, EmissionSourceRole } from '../types';

export class ProcedureGenerationService {
    static generateMarkdown(data: ProcedureData): string {
        const { framework, roles, qaqc } = data;
        const today = new Date().toISOString().split('T')[0];

        return `# 溫室氣體盤查管理程序書

**文件編號**：GHG-001
**版本**：1.0
**生效日期**：${today}
**制定單位**：永續發展委員會

---

## 1. 目的 (Purpose)
本程序書旨在建立本公司之溫室氣體盤查管理機制，確保盤查數據之準確性、一致性與透明度，並符合 **ISO 14064-1:2018** 標準及主管機關要求。

## 2. 適用範圍 (Scope)
本程序適用於本公司 **${framework.reportingBoundary}** 之溫室氣體排放盤查作業，涵蓋範疇一(直接排放)、範疇二(能源間接排放)及經鑑別為重大之範疇三(其他間接排放)。

## 3. 權責 (Roles & Responsibilities)
*   **永續發展委員會**：負責審核盤查結果與管理程序，並提供資源支持。
*   **盤查推動小組**：負責規劃盤查時程、彙整數據、計算排放量及撰寫報告書。
*   **各部門權責人員**：負責依據本程序書規定之頻率與方式，定期收集並回報活動數據。

## 4. 盤查邊界設定 (Boundary Setting)

### 4.1 組織邊界
本公司採用 **${framework.organizationBoundary === 'Operational Control' ? '營運控制權法 (Operational Control)' : '股權比例法 (Equity Share)'}** 設定組織邊界。

### 4.2 營運邊界
*   **範疇一 (Scope 1)**：
${this.renderSources(roles, 'Scope 1')}
*   **範疇二 (Scope 2)**：
${this.renderSources(roles, 'Scope 2')}
*   **範疇三 (Scope 3)**：
${this.renderSources(roles, 'Scope 3')}

## 5. 基準年 (Base Year)
*   **基準年設定**：本公司設定 **${framework.baseYear}** 年為溫室氣體盤查基準年。
*   **基準年選擇理由**：${framework.baseYearRationale}
*   **基準年重新計算**：若發生以下變更且累積影響排放量超過 **${framework.recalculationThreshold}%** 時，應重新計算基準年排放量。

## 6. 量化方法 (Quantification Methodology)
本公司採用 **混合方法 (Hybrid Methodology)** 進行範疇三排放量計算，依據數據可得性選擇最適方法：
1.  **支出法 (Spend-based Method)**：適用於無法取得活動數據之類別，以採購金額乘上 EEIO 係數計算。
2.  **平均數據法 (Average-data Method)**：適用於可取得活動數據但無供應商特定係數時。
3.  **供應商特定法 (Supplier-specific Method)**：優先採用供應商直接提供之碳足跡數據。

*   **公式**：
    *   一般：排放量 = 活動數據 × 排放係數 × GWP 值
    *   支出法：排放量 = 採購金額 × EEIO 係數

## 7. 數據品質管理 (Data Quality Management)

### 7.1 數據收集規範
各排放源之數據收集頻率與權責如下表：

| 排放源 | 量化方法 | 數據來源 | 收集頻率 | 負責單位 | 記錄方式 |
| :--- | :--- | :--- | :--- | :--- | :--- |
${roles.map(r => `| ${r.isGroup ? '**[彙總]** ' : ''}${r.sourceName} | ${r.methodology || 'N/A'} | ${r.dataProvider} | ${r.frequency} | ${r.responsibleDept} | ${r.recordMethod} |`).join('\n')}

### 7.2 數據檢核 (QA/QC)
${qaqc.crossCheck ? '*   **交叉比對**：盤查推動小組應將當期數據與去年同期或歷史平均值進行比對。' : ''}
${qaqc.internalAudit ? '*   **內部稽核**：每年至少執行一次內部稽核，確認盤查作業符合本程序書要求。' : ''}
${qaqc.anomalyDetection ? '*   **異常偵測**：啟用 AI 異常偵測機制，自動標記偏離常態之數據。' : ''}

### 7.3 不確定性評估
${qaqc.uncertaintyAssessment ? '針對活動數據與排放係數進行不確定性評估，並致力於降低高不確定性項目之風險。' : '本年度暫不執行量化不確定性評估。'}

${qaqc.aiValidation ? `### 7.4 AI 輔助數據處理管控 (AI Assisted Data Processing)
本公司使用 **NetZeroPath ESGxAgent** 輔助處理範疇三巨量數據，針對 AI 自動化作業實施以下管控：
*   **數據清洗 (Normalization)**：針對 AI 自動合併之供應商名稱，應由採購人員進行抽樣覆核。
*   **數據補全 (Imputation)**：針對系統標記為 isEstimated 之推估數據，應確認其合理性。` : ''}

### 7.3 不確定性評估
${qaqc.uncertaintyAssessment ? '針對活動數據與排放係數進行不確定性評估，並致力於降低高不確定性項目之風險。' : '本年度暫不執行量化不確定性評估。'}

## 8. 文件保存
原始憑證與盤查紀錄應保存至少 **${qaqc.documentRetentionYears}** 年。

## 附件
1.  附件一：溫室氣體盤查邊界清單
2.  附件二：排放源與權責分工表 (詳見 7.1)
3.  附件三：不確定性評估報告
4.  **附件四：詳細審計鏈 (Detailed Audit Trail)**
    *   本附件由 ESGxAgent 系統自動生成，包含所有 Scope 3 類別之詳細計算公式、係數來源與 AI 估算標記。
    *   請參閱系統匯出之 `Scope3_Audit_Log.pdf`。
`;
    }

    private static renderSources(roles: EmissionSourceRole[], scope: string): string {
        const sources = roles.filter(r => r.scope === scope);
        if (sources.length === 0) return '    *   (無)';
        return sources.map(s => `    *   ${s.sourceName} (${s.category})`).join('\n');
    }
}
