import { GoogleGenerativeAI } from "@google/generative-ai"
import { DatasetSummary } from "@/types"

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
)

async function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function generateInsights(summary: DatasetSummary, retryCount = 0): Promise<string> {
  const models = ["gemini-2.0-flash", "gemini-2.0-flash-lite", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-flash-latest"];
  const currentModelName = models[Math.min(retryCount, models.length - 1)];
  
  try {
    const model = genAI.getGenerativeModel({
      model: currentModelName
    })

    const prompt = `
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
2. Two possible outliers
3. Three recommended follow-up checks
4. Data quality concerns

Keep under 200 words.
Use bullet points.
`

    const result = await model.generateContent(prompt)
    const response = await result.response

    return response.text()

  } catch (error: any) {
    console.error(`Gemini Error (${currentModelName}):`, error)
    
    // Handle Rate Limit (429) or Service Unavailable (503)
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
