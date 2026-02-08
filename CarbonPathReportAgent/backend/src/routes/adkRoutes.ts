import { Router } from 'express';
import { orchestrator } from '../adk/setup';
import { v4 as uuidv4 } from 'uuid';
import { AgentMessage } from '../adk/core/types';

const router = Router();

// Send a message to the agent system
router.post('/message', async (req, res) => {
    try {
        const { to, content, type = 'ACTION' } = req.body;

        if (!to || !content) {
            res.status(400).json({ error: 'Missing "to" or "content" fields' });
            return;
        }

        const message: AgentMessage = {
            id: uuidv4(),
            type: type,
            from: 'USER', // Web UI User
            to: to,
            content: content,
            timestamp: Date.now()
        };

        // We don't await the full chain here because it might be long-running.
        // We just fire the message into the Orchestrator.
        // However, for a simple request-response UX, we might want to wait for a specific reply?
        // For now, let's just acknowledge receipt. The UI should poll /history or use WebSocket.
        await orchestrator.sendMessage(message);

        res.status(200).json({ status: 'sent', messageId: message.id });
    } catch (error) {
        console.error('[ADK API] Error sending message:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Get message history (Polling for now, WebSocket later)
router.get('/history', (req, res) => {
    const history = orchestrator.getHistory();
    res.status(200).json(history);
});

// Get registered agents
router.get('/agents', (req, res) => {
    // We need to expose a method in Orchestrator to list agents
    // For now, let's just return a static list or modify Orchestrator
    // Assuming Orchestrator has a way to list agents, or we just return success
    res.status(200).json({ status: 'ok' });
});

export default router;
