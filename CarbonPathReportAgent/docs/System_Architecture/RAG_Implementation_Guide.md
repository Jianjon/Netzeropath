# RAG Implementation Guide

## 1. System Overview

The RAG (Retrieval-Augmented Generation) system is designed to enhance the AI's ability to answer questions by retrieving relevant information from a knowledge base of documents.

### Architecture

- **L1: Hybrid RAG (Implemented)**: Combines keyword and semantic search for static authoritative documents (e.g., regulations, standards).
- **L2: Corrective RAG (Implemented)**: AI evaluates relevance and correctness, filtering out hallucinations.
- **L3: Agentic RAG (Implemented)**: Multi-agent collaboration for task execution.
- **L4: Growing RAG (Planned)**: Records user decision processes and feedback.
- **L5: Pattern RAG (Planned)**: Cross-enterprise analysis of decision patterns.

## 2. Document Processing Pipeline

### 2.1 PDF Processing (`PDFProcessor.ts`)
- Extracts text from PDF files using `pdf-parse`.
- Cleans and normalizes text (removes page numbers, excessive whitespace).

### 2.2 Semantic Chunking (`SemanticChunker.ts`)
- **Strategy**: Hierarchical chunking (Chapter -> Topic -> Paragraph).
- **Fallback**: Splits large paragraphs by sentences if they exceed `maxChunkSize` (1000 words).
- **Metadata**: Preserves chapter and topic titles for better context.

### 2.3 Vectorization & Storage (`RAGService.ts`)
- **Embeddings**: Google Gemini `text-embedding-004`.
- **Storage**: Firestore Vector Search (`document_embeddings` collection).
- **Dimensions**: 768.
- **Distance Measure**: COSINE.

## 3. API Reference

### Upload Document
- **Endpoint**: `POST /api/documents/upload`
- **Body**: `multipart/form-data` with `file` field (PDF only).
- **Response**: Document ID and chunking statistics.

### Search Documents
- **Endpoint**: `POST /api/documents/search`
- **Body**:
  ```json
  {
    "query": "What are the 4 pillars of TCFD?",
    "topK": 5
  }
  ```
- **Response**: List of relevant chunks with scores.

### RAG Query
- **Endpoint**: `POST /api/documents/query`
- **Body**:
  ```json
  {
    "question": "How to conduct scenario analysis?",
    "context": "Optional extra context"
  }
  ```
- **Response**: AI-generated answer with source citations.

## 4. Cost Estimation

### TCFD Report Example
- **File**: `FINAL-2017-TCFD-Report.pdf` (74 pages)
- **Characters**: ~228,000
- **Estimated Cost**: ~$0.0057 USD (based on Vertex AI pricing).

## 5. Future Roadmap (L4 Growing RAG)

### Phase 1: Decision Logging
- Record user decisions in TCFD workflow (Risk Selection, Strategy Design).
- Store decision context and reasoning.

### Phase 2: AI Content Indexing
- Index all AI-generated content (Risk Descriptions, Scenario Analysis).
- Use as "Synthetic RAG" for future retrieval.

### Phase 3: Cross-Module Memory
- Enable TCFD module to query Carbon Inventory data.
