import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function GET() {
  try {
    const start = Date.now();
    const { data, error } = await supabase
      .from("reports")
      .select("id")
      .limit(1);
    const duration = Date.now() - start;

    return NextResponse.json({
      status: error ? "error" : "ok",
      duration,
      error: error || null,
      data: data || null
    });
  } catch (err: any) {
    return NextResponse.json({
      status: "exception",
      message: err.message
    }, { status: 500 });
  }
}
