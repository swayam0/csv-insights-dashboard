import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function GET() {
  let dbStatus = "disconnected"
  let llmStatus = "unreachable"
  let dbError: string | null = null;
  let llmError: string | null = null;

  try {
    const localSupabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { error } = await localSupabase
      .from("reports")
      .select("id")
      .limit(1)

    if (!error) {
      dbStatus = "connected"
    } else {
      dbStatus = "disconnected";
      dbError = error.message;
    }
  } catch (err: any) {
    dbError = err.message || "Unknown DB error";
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const models = ["gemini-2.0-flash", "gemini-2.0-flash-lite", "gemini-1.5-flash", "gemini-1.5-pro", "gemini-flash-latest"];
    let retryAfter: string | null = null;

    for (const modelName of models) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        await model.generateContent("ping");
        llmStatus = "reachable"
        break;
      } catch (err: any) {
        if (err.status === 429 || err.message?.includes("429") || err.message?.includes("quota")) {
          llmStatus = "rate limited";
          try {
            const errorMsg = err.message || "";
            const match = errorMsg.match(/retryDelay\\":\\"(\d+s)\\"/);
            if (match && match[1]) {
              retryAfter = match[1];
            } else {
              const errorText = JSON.stringify(err);
              const jsonMatch = errorText.match(/retryDelay":"(\d+s)"/);
              if (jsonMatch && jsonMatch[1]) {
                retryAfter = jsonMatch[1];
              }
            }
          } catch (e) {}
        }
        llmError = err.message || "Unknown LLM error";
      }
    }
    
    if (llmStatus === "rate limited" && retryAfter) {
      llmStatus = `rate limited (retry in ${retryAfter})`;
    }
  } catch (err: any) {
    llmError = err.message || "Unknown LLM error during initialization";
  }

  return NextResponse.json({
    backend: "ok",
    database: dbStatus,
    llm: llmStatus,
    details: {
      db: dbError,
      llm: llmError
    }
  })
}
