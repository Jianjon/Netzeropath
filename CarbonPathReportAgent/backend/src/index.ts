import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

import aiRoutes from './routes/aiRoutes';
import adkRoutes from './routes/adkRoutes';
import tcfdRoutes from './routes/tcfd';
import materialityRoutes from './routes/materialityRoutes';
import projectRoutes from './routes/projectRoutes';
import documentRoutes from './routes/document.routes';
import decisionRoutes from './routes/decision.routes';
import { initializeAgents } from './adk/setup';

// Initialize ADK
initializeAgents().catch(console.error);

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/ai', aiRoutes);
app.use('/api/adk', adkRoutes);
app.use('/api/tcfd', tcfdRoutes);
app.use('/api/materiality', materialityRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/decisions', decisionRoutes);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
