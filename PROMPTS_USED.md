# Prompts Used

### 1. Analysis Prompt (Used in `lib/llm.ts`)

```text
You are a professional data analyst.

Dataset Overview:
- Total Rows: ${summary.rowCount}
- Columns: ${summary.columns.join(", ")}

Numeric Summary:
${JSON.stringify(summary.numericStats, null, 2)}

Category Summary:
${JSON.stringify(summary.categoryStats, null, 2)}

Sample Rows:
${JSON.stringify(summary.sampleRows, null, 2)}

Generate:
1. Three key trends
2. Two possible outliers or anomalies
3. Three recommended follow-up checks
4. Any data quality concerns

Keep response under 200 words.
Use bullet points.
Be practical and specific.
```

### 2. Development Scaffolding Prompt

> "Build a CSV Insights Dashboard using Next.js (App Router), Supabase, and Gemini. Include a step-based UI for uploading, previewing, and generating insights with Recharts for visualization."

### 3. Debugging / Refactoring Prompts

> "Refactor the navigation and layout to look more premium and professional, using Inter font and sticky glassmorphism 효과."
> "Add file size and extension validation to the CSV uploader component."
> "Implement exponential backoff and model fallback (2.0 Flash -> 2.0 Flash Lite -> 1.5 Flash -> 1.5 Pro) to handle Gemini API rate limits (429 errors)."
> "Update the status API to extract and report the exact 'retryDelay' from Gemini quota errors."
> "Create a multi-stage Dockerfile and docker-compose.yml for production-optimized deployment."
