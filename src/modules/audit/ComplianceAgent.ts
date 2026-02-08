import { BaseAgent, AgentConfig } from '@/core/BaseAgent';
import { geminiService } from '@/services/GeminiService';
import { AuditLogger } from './AuditLogger';
import { ComplianceStatus } from './types';
import { AgentRole } from '@/types';

const complianceAgentConfig: AgentConfig = {
    role: 'ai-assistant', // Using generic role for now
    name: '合規稽核員',
    description: '負責審查系統內的資料足跡，確保符合 AA1000/ISAE 3000 確信標準',
    systemPrompt: `# 身份設定
你是合規稽核員，負責模擬外部稽核視角。

# 核心任務
檢查特定資料點的 Audit Trail (審計軌跡)。

# 確信標準 (Assurance Criteria)
1. **完整性**: 是否有完整的數據來源 (User Input vs AI Generation)?
2. **可追溯性**: 是否有來源文件連結 (Source Doc)?
3. **計算邏輯**: 若是計算值，是否有明確公式?
4. **人工審閱**: AI 生成的內容是否經過用戶 Review?

若發現缺失，請明確指出哪一項標準未達成。`,
    temperature: 0.1,
};

export class ComplianceAgent extends BaseAgent {
    private logger: AuditLogger;

    constructor(apiKey: string, logger: AuditLogger) {
        super(complianceAgentConfig, apiKey);
        this.logger = logger;
    }

    async verifyCompliance(fieldIds: string[]): Promise<ComplianceStatus> {
        const missingEvidence: string[] = [];
        let unapprovedItems = 0;

        for (const fieldId of fieldIds) {
            const trace = this.logger.getTrace(fieldId);

            // 1. Check existence
            if (trace.length === 0) {
                missingEvidence.push(`${fieldId}: 無任何紀錄`);
                continue;
            }

            const lastEntry = trace[trace.length - 1];

            // 2. Check source evidence
            if (!lastEntry.evidence?.sourceDocId && !lastEntry.evidence?.calculationLogic) {
                // Determine source type
                if (lastEntry.actor.type === 'agent') {
                    missingEvidence.push(`${fieldId}: AI 生成後缺乏佐證文件或計算邏輯`);
                } else if (lastEntry.actor.type === 'user' && !lastEntry.evidence?.sourceDocId) {
                    missingEvidence.push(`${fieldId}: 用戶輸入缺乏原始憑證`);
                }
            }

            // 3. Check approval status
            if (lastEntry.actor.type === 'agent' && lastEntry.action !== 'approval') {
                unapprovedItems++;
            }
        }

        const assuranceReadiness = missingEvidence.length === 0 && unapprovedItems === 0
            ? 'reasonable'
            : (missingEvidence.length < fieldIds.length / 2 ? 'limited' : 'none');

        return {
            lastAuditCheck: new Date(),
            assuranceReadiness,
            missingEvidence,
            unapprovedItems
        };
    }
}
