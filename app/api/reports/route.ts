import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("reports")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5)

    if (error) {
      console.error("Supabase fetch error:", error);
      return NextResponse.json(
        { error: "Failed to fetch reports" },
        { status: 500 }
      )
    }

    return NextResponse.json({ reports: data })
  } catch (error) {
    console.error("Reports API error:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    )
  }
}
