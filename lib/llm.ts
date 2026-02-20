import { GoogleGenerativeAI } from "@google/generative-ai"
import { DatasetSummary } from "@/types"

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
)

async function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function generateInsights(summary: DatasetSummary, retryCount = 0): Promise<string> {
  const models = ["gemini-2.0-flash", "gemini-2.0-flash-lite", "gemini-1.5-pro", "gemini-flash-latest"];
  const currentModelName = models[Math.min(retryCount, models.length - 1)];
  
  try {
    const model = genAI.getGenerativeModel({
      model: currentModelName
    })

    const prompt = `
You are a professional data analyst. Use the provided statistics to generate deep business insights.

Dataset Overview:
- Total Rows: ${summary.rowCount}
- Columns: ${summary.columns.join(", ")}

Statistical Analysis:
- Trends: ${JSON.stringify(summary.trends, null, 2)}
- Anomalies: ${JSON.stringify(summary.anomalies, null, 2)}
- Correlations: ${JSON.stringify(summary.correlations, null, 2)}

Numeric Summary:
${JSON.stringify(summary.numericStats, null, 2)}

Category Summary:
${JSON.stringify(summary.categoryStats, null, 2)}

Sample Rows:
${JSON.stringify(summary.sampleRows, null, 2)}

Generate:
1. **Business Performance**: Interpret the trends and correlations.
2. **Alerts & Anomalies**: Explain the detected outliers and their potential impact.
3. **Strategic Recommendations**: Provide actionable advice based on the data.
4. **Data Health**: Mention any quality concerns.

Keep under 300 words. Use concise bullet points and bold text for key metrics.
`

    const result = await model.generateContent(prompt)
    const response = await result.response

    return response.text()

  } catch (error: any) {
    console.error(`Gemini Error (${currentModelName}):`, error)
    
    const isRetryable = error.message?.includes("429") || error.message?.includes("503") || error.message?.includes("quota");
    
    if (isRetryable && retryCount < 4) {
      const waitTime = Math.pow(3, retryCount) * 2000 + Math.random() * 1000;
      console.log(`Retrying in ${Math.round(waitTime)}ms... (Attempt ${retryCount + 1})`);
      await delay(waitTime);
      return generateInsights(summary, retryCount + 1);
    }

    throw new Error(error.message || "Failed to generate insights from Gemini")
  }
}

export async function queryData(summary: DatasetSummary, query: string, retryCount = 0): Promise<string> {
  const models = ["gemini-2.0-flash", "gemini-2.0-flash-lite", "gemini-1.5-pro"];
  const currentModelName = models[Math.min(retryCount, models.length - 1)];

  try {
    const model = genAI.getGenerativeModel({
      model: currentModelName
    })

    const prompt = `
You are a helpful data assistant. Answer the user's question about the following dataset summary.

Dataset Summary:
${JSON.stringify({
  rowCount: summary.rowCount,
  columns: summary.columns,
  numericStats: summary.numericStats,
  categoryStats: summary.categoryStats,
  trends: summary.trends,
  anomalies: summary.anomalies,
  correlations: summary.correlations,
  sampleRows: summary.sampleRows
}, null, 2)}

User Question: "${query}"

Return a natural language answer. Be specific and reference numbers from the data.
If you can't answer from the summary, say so politely.
`

    const result = await model.generateContent(prompt)
    const response = await result.response

    return response.text()

  } catch (error: any) {
    console.error(`Gemini Query Error (${currentModelName}):`, error)
    
    const isRetryable = error.message?.includes("429") || error.message?.includes("503") || error.message?.includes("quota");
    
    if (isRetryable && retryCount < 4) {
      const waitTime = Math.pow(3, retryCount) * 2000 + Math.random() * 1000;
      await delay(waitTime);
      return queryData(summary, query, retryCount + 1);
    }

    throw new Error(error.message || "Failed to query data with Gemini")
  }
}
