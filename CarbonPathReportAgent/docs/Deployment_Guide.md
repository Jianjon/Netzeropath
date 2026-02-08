# Deployment Guide

This guide outlines the steps to deploy the **NetZeroPath ESGxAgent** to the cloud.

## Architecture
- **Frontend**: React (Vite) -> Deployed to **Vercel** (Recommended) or Firebase Hosting.
- **Backend**: Node.js (Express) -> Deployed to **Google Cloud Run**.
- **Database**: Firebase Firestore (Managed).
- **AI**: Google Gemini API (Managed).

---

## Part 1: Backend Deployment (Google Cloud Run)

### Prerequisites
- Google Cloud Platform (GCP) Account.
- `gcloud` CLI installed and authenticated.
- A GCP Project created.

### Steps

1.  **Navigate to Backend Directory**
    ```bash
    cd backend
    ```

2.  **Build & Submit Container**
    Replace `[PROJECT_ID]` with your GCP Project ID.
    ```bash
    gcloud builds submit --tag gcr.io/[PROJECT_ID]/esg-agent-backend
    ```

3.  **Deploy to Cloud Run**
    ```bash
    gcloud run deploy esg-agent-backend \
      --image gcr.io/[PROJECT_ID]/esg-agent-backend \
      --platform managed \
      --region asia-east1 \
      --allow-unauthenticated \
      --set-env-vars GOOGLE_API_KEY=[YOUR_API_KEY]
    ```

4.  **Get Backend URL**
    Copy the URL provided by Cloud Run (e.g., `https://esg-agent-backend-xyz.a.run.app`).

---

## Part 2: Frontend Deployment (Vercel)

### Prerequisites
- Vercel Account.
- Vercel CLI installed (`npm i -g vercel`) or GitHub repository connected to Vercel.

### Steps

1.  **Update API URL**
    In your local code, ensure the frontend points to the production backend URL.
    - Create/Update `.env.production` in `frontend/`:
      ```env
      VITE_API_BASE_URL=https://esg-agent-backend-xyz.a.run.app/api
      ```

2.  **Deploy with Vercel**
    Navigate to the root or frontend directory.
    ```bash
    cd frontend
    vercel
    ```
    - Follow the prompts.
    - Set `Output Directory` to `dist` if asked (Vite default).

3.  **Environment Variables**
    In Vercel Dashboard > Settings > Environment Variables, add:
    - `VITE_API_BASE_URL`: Your Cloud Run Backend URL.

---

## Part 3: Verification

1.  Open your Vercel URL.
2.  Navigate to **Materiality Assessment**.
3.  Create a test project.
4.  Verify that Agents trigger correctly (logs will appear in Cloud Run logs).
