import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { GoogleGenerativeAI } from "@google/generative-ai";
import { logger } from "@/lib/logger";

export async function GET() {
  const start = Date.now();

  const checkDatabase = async () => {
    try {
      const localSupabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { error } = await localSupabase.from("reports").select("id").limit(1);
      return { 
        status: !error ? "connected" : "disconnected", 
        error: error?.message || null 
      };
    } catch (err: any) {
      return { status: "disconnected", error: err.message };
    }
  };

  const checkLLM = async () => {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      // Use a Promise with a timeout for the LLM check
      const pingPromise = model.generateContent("ping");
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("Timeout")), 5000)
      );

      await Promise.race([pingPromise, timeoutPromise]);
      return { status: "reachable", error: null };
    } catch (err: any) {
      if (err.status === 429 || err.message?.includes("429") || err.message?.includes("quota")) {
        return { status: "rate limited", error: err.message };
      }
      return { status: "unreachable", error: err.message };
    }
  };

  const [dbResult, llmResult] = await Promise.all([
    checkDatabase(),
    checkLLM()
  ]);

  const duration = Date.now() - start;
  logger.info("Health check completed", { duration, db: dbResult.status, llm: llmResult.status });

  return NextResponse.json({
    backend: "ok",
    database: dbResult.status,
    llm: llmResult.status,
    performance: {
      total_ms: duration
    },
    details: {
      db: dbResult.error,
      llm: llmResult.error
    }
  });
}
