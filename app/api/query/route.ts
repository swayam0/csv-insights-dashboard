import { NextResponse } from "next/server"
import { queryData } from "@/lib/llm"
import { datasetSummarySchema } from "@/types/validation"
import { z } from "zod"
import { logger } from "@/lib/logger"

const queryRequestSchema = z.object({
  query: z.string().min(1, "Query is required"),
  datasetSummary: datasetSummarySchema,
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const validation = queryRequestSchema.safeParse(body)

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: validation.error.format() },
        { status: 400 }
      )
    }

    const { query, datasetSummary } = validation.data

    logger.info("Processing data query", { queryLength: query.length })
    const answer = await queryData(datasetSummary, query)

    return NextResponse.json({ answer })
  } catch (error: any) {
    logger.error("Query API error", { error: error.message })
    const message = error.message || "Internal server error";
    const status = error.message?.includes("429") || error.message?.includes("quota") ? 429 : 500;
    
    return NextResponse.json(
      { error: message },
      { status }
    )
  }
}
