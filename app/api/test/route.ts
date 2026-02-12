import { NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

export async function GET() {
  try {
    const genAI = new GoogleGenerativeAI(
      process.env.GEMINI_API_KEY!
    )

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash"
    })

    const result = await model.generateContent("Say hello")
    const response = await result.response

    return NextResponse.json({
      success: true,
      text: response.text()
    })

  } catch (err: any) {
    console.error("Gemini Test Error:", err);
    return NextResponse.json({
      success: false,
      error: err.message,
      details: err
    })
  }
}
