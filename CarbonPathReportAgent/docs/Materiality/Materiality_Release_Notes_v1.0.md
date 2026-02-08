# Release Notes - Materiality Assessment Module v1.0

**Date:** 2025-12-04
**Status:** Ready for Deployment

## Overview
We are pleased to announce the completion of the **Materiality Assessment Module v1.0**. This module provides a comprehensive, AI-assisted workflow for identifying, assessing, and prioritizing material ESG issues, fully compliant with GRI and SASB standards.

## New Features

### 1. AI-Driven Analysis
-   **Industry Analyst Agent**: Automatically identifies potential material issues based on company profile, industry, and region.
-   **RAG Integration**: Incorporates real-world regulations and standards from our Knowledge Base into the analysis.
-   **Hybrid Mode**: Combines AI insights with strict rule-based mappings for mandatory compliance.

### 2. Interactive Wizard UI
-   **Step-by-Step Workflow**: Guided process from Industry Selection to Final Reporting.
-   **Stakeholder Survey Builder**: Automatically generates tailored survey questions.
-   **Visual Matrix**: Interactive Double Materiality Matrix for easy prioritization.

### 3. Robust Backend & Persistence
-   **State Management**: Progress is automatically saved to the cloud (Firestore), allowing users to pause and resume.
-   **Project Integration**: Seamlessly integrates with the wider NetZeroPath project management system.

## Technical Highlights
-   **Frontend**: React, Context API, Tailwind CSS.
-   **Backend**: Node.js, Express, LangChain (ADK), Firebase Firestore.
-   **AI**: Google Gemini Pro (via Vertex AI / AI Studio), RAG (Vector Search).

## Deployment Instructions
1.  **Environment Variables**: Ensure `GOOGLE_API_KEY` and Firebase credentials are configured in the backend environment.
2.  **Build**: Run `npm run build` for both frontend and backend.
3.  **Start**: Start the backend server (`npm start`) and serve the frontend build.
4.  **Verification**: Run `npx tsx verify_materiality_e2e.ts` to confirm system health post-deployment.
