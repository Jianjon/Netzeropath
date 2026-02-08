# IFRS S2 Agent Backend

This is the backend service for the IFRS S2 Agent, built with Node.js, Express, and Google Cloud Platform services.

## Prerequisites

- Node.js (v18+)
- Google Cloud Project with Vertex AI API enabled
- Cloud SQL instance (PostgreSQL)
- Firebase Project

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file in the root directory:
    ```env
    PORT=8080
    GOOGLE_CLOUD_PROJECT_ID=your-project-id
    GOOGLE_APPLICATION_CREDENTIALS=path/to/service-account.json
    DATABASE_URL=postgres://user:password@host:5432/dbname
    ```

3.  **Database Migration**:
    Run the schema script in your Cloud SQL instance:
    ```bash
    psql -h <cloud-sql-ip> -U <user> -d <dbname> -f src/db/schema.sql
    ```

4.  **Run Locally**:
    ```bash
    npm run dev
    ```

## API Endpoints

- `POST /api/ai/impact`: Calculate financial impact
- `POST /api/ai/strategy`: Suggest strategy costs
- `POST /api/ai/value-chain`: Analyze value chain
- `POST /api/ai/report`: Generate report
- `POST /api/ai/validate-financial`: Validate financial adjustments
- `POST /api/ai/analyze-requirements`: Analyze data requirements
- `POST /api/ai/validate-strategy`: Validate strategy
- `POST /api/ai/validate-value-chain`: Validate value chain adjustments

## Deployment

Build and deploy to Cloud Run:

```bash
gcloud run deploy ifrs-s2-backend --source .
```
