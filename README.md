# 🅱 CSV Insights Dashboard

A professional, AI-powered dashboard for analyzing CSV data. Upload files, preview data, visualize trends with interactive charts, and generate deep insights using LLMs.

## 🚀 Features

- **CSV Processing**: Robust parsing using `PapaParse` with file size (2MB) and format validation.
- **Data Visualization**: Dynamic bar charts using `Recharts` for numeric analysis.
- **AI Insights**: Automated trend detection and anomaly analysis powered by Gemini 1.5 Flash.
- **Persistence**: Recent reports are saved to a Supabase PostgreSQL database.
- **System Monitoring**: A dedicated status page to track the health of the API, Database, and LLM services.
- **Export**: Copy insights to clipboard or download as a `.txt` file.

## 🛠 Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS
- **Database**: Supabase (Postgres)
- **AI/LLM**: Google Gemini API
- **Charts**: Recharts
- **Parsing**: PapaParse
- **Containerization**: Docker, Docker Compose

## 🚦 Getting Started

### 1. Prerequisites

- Node.js 18+
- A Supabase project with a `reports` table:

```sql
create table reports (
  id uuid primary key default gen_random_uuid(),
  file_name text,
  summary text,
  created_at timestamp with time zone default now()
);
```

### 2. Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-key
GEMINI_API_KEY=your-gemini-api-key
```

### 3. Installation

#### Option A: Docker (Recommended)

Run the entire stack with a single command:

```bash
docker-compose up --build
```

#### Option B: Manual

```bash
npm install
npm run dev
```

## 📜 What is done

- [x] CSV upload and validation (2MB limit).
- [x] Interactive data preview table.
- [x] Dynamic bar charts using Recharts.
- [x] AI-powered insight generation (Gemini 2.0 Flash).
- [x] Persistent report history via Supabase.
- [x] Export features (Copy to clipboard/Download .txt).
- [x] System health status monitoring.
- [x] **Automated Testing**: Unit and integration tests with Vitest.
- [x] **Input Validation**: Strict schema validation using Zod.
- [x] **Operational Rigor**: Structured logging and environment validation.

## 🧪 Testing

The project includes a comprehensive suite of unit and integration tests covering AI logic and API routes.

```bash
npm test
```

## 🛡️ Security & Reliability

- **Zod Validation**: All API requests and file uploads are validated against strict schemas to prevent XSS and malformed data.
- **Error Boundaries**: Frontend crashes are caught by a global Error Boundary to prevent a blank screen.
- **Environment Validation**: System validates required keys (Gemini, Supabase) at startup to ensure operational readiness.
- **Structured Logging**: Standardized JSON logging for production monitoring and debugging.

## 🚧 What is not done

- **Multi-file upload**: Only single CSV files are supported currently.
- **Advanced data cleaning**: Relies on the user uploading relatively clean CSVs; does not handle complex data transformation.
- **User Authentication**: The current version is a public dashboard; individual user accounts are not implemented.
- **Real-time Collaboration**: No shared editing or live commenting features.
