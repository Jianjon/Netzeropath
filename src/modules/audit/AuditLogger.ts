import { AuditLogEntry, AuditActionType } from './types';
import { v4 as uuidv4 } from 'uuid';

export class AuditLogger {
    private logs: AuditLogEntry[] = [];

    /**
     * Log an action performed by an actor (User or Agent)
     */
    log(
        actor: { id: string; type: 'user' | 'agent' | 'system'; role?: string },
        action: AuditActionType,
        target: { fieldId: string; module: string; context?: string },
        change: { previousValue?: any; newValue: any },
        evidence?: { sourceDocId?: string; calculationLogic?: string; confidenceScore?: number }
    ): AuditLogEntry {
        const entry: AuditLogEntry = {
            id: uuidv4(),
            timestamp: new Date(),
            actor,
            action,
            target,
            change,
            evidence,
            metadata: {
                sessionId: 'current-session', // In real app, get from context
            }
        };

        this.logs.push(entry);
        console.log(`[AUDIT] ${action.toUpperCase()} on ${target.fieldId} by ${actor.type}:${actor.id}`);
        return entry;
    }

    /**
     * Retrieve logs for a specific target field (Data Lineage)
     */
    getTrace(fieldId: string): AuditLogEntry[] {
        return this.logs
            .filter(log => log.target.fieldId === fieldId)
            .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
    }

    /**
     * Check if a field requires assurance evidence
     */
    validateEvidence(fieldId: string): { isValid: boolean; reason?: string } {
        const trace = this.getTrace(fieldId);
        if (trace.length === 0) return { isValid: false, reason: 'No audit trail found' };

        const lastEntry = trace[trace.length - 1];
        if (!lastEntry.evidence?.sourceDocId && !lastEntry.evidence?.calculationLogic) {
            return { isValid: false, reason: 'Missing source document or calculation logic' };
        }

        return { isValid: true };
    }

    getAllLogs(): AuditLogEntry[] {
        return this.logs;
    }
}

// Singleton for POC
export const auditLogger = new AuditLogger();
