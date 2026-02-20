import { NextResponse } from "next/server"
import { generateInsights } from "@/lib/llm"
import { supabase } from "@/lib/supabase"
import { generateInsightsRequestSchema } from "@/types/validation"
import { logger } from "@/lib/logger"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validation = generateInsightsRequestSchema.safeParse(body)

    if (!validation.success) {
      logger.warn("Invalid API request body", { errors: validation.error.format() })
      return NextResponse.json(
        { error: "Invalid request data", details: validation.error.format() },
        { status: 400 }
      )
    }

    const { fileName, datasetSummary } = validation.data

    logger.info("Generating insights", { fileName })
    const insights = await generateInsights(datasetSummary)

    const { data: insertedReport, error } = await supabase.from("reports").insert([
      {
        file_name: fileName,
        summary: insights,
      },
    ]).select().single()

    if (error) {
      logger.error("Database insert failed", { error, fileName })
      return NextResponse.json(
        { error: "Database operation failed" },
        { status: 500 }
      )
    }

    logger.info("Insights generated and saved", { fileName, id: insertedReport?.id })
    return NextResponse.json({ insights, id: insertedReport?.id })
  } catch (error: any) {
    logger.error("API route error", { error: error.message })
    const message = error.message || "Internal server error";
    const status = error.message?.includes("429") || error.message?.includes("quota") ? 429 : 500;
    
    return NextResponse.json(
      { error: message },
      { status }
    )
  }
}
