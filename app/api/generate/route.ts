import { NextResponse } from "next/server"
import { generateInsights } from "@/lib/llm"
import { supabase } from "@/lib/supabase"

export async function POST(req: Request) {
  try {
    const { fileName, datasetSummary } = await req.json()

    if (!datasetSummary) {
      return NextResponse.json(
        { error: "No dataset summary provided" },
        { status: 400 }
      )
    }

    const insights = await generateInsights(datasetSummary)

    const { error } = await supabase.from("reports").insert([
      {
        file_name: fileName,
        summary: insights,
      },
    ])

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Database insert failed" },
        { status: 500 }
      )
    }

    return NextResponse.json({ insights })
  } catch (error: any) {
    console.error("API error:", error);
    const message = error.message || "Internal server error";
    const status = error.message?.includes("429") || error.message?.includes("quota") ? 429 : 500;
    
    return NextResponse.json(
      { error: message },
      { status }
    )
  }
}
