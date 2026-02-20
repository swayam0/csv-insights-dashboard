"use client"

import { useState } from "react"
import { DatasetSummary } from "@/types"

interface QueryInterfaceProps {
  summary: DatasetSummary | null;
}

export default function QueryInterface({ summary }: QueryInterfaceProps) {
  const [query, setQuery] = useState("")
  const [answer, setAnswer] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleQuery = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!summary || !query.trim()) return

    setLoading(true)
    setError(null)
    setAnswer("")

    try {
      const res = await fetch("/api/query", {
        method: "POST",
        body: JSON.stringify({ query, datasetSummary: summary }),
        headers: { "Content-Type": "application/json" },
      })

      if (!res.ok) {
        const errData = await res.json()
        throw new Error(errData.error || "Failed to get answer")
      }

      const result = await res.json()
      setAnswer(result.answer)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!summary) return null

  return (
    <div className="glass p-8 rounded-3xl relative overflow-hidden animate-in fade-in zoom-in duration-500">
      <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
        <span className="w-6 h-6 bg-slate-100 rounded-lg flex items-center justify-center text-slate-900 font-bold">3</span>
        Interactive Query Mode
      </h2>
      
      <form onSubmit={handleQuery} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about this data... (e.g., Which month was best?)"
            className="w-full bg-white border-slate-200 rounded-2xl text-sm font-medium text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-4 border transition-all pr-12"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="absolute right-2 top-1.5 p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 transition-all active:scale-95 shadow-lg shadow-blue-200/50"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-xs font-bold text-center">
          {error}
        </div>
      )}

      {answer && (
        <div className="mt-6 p-6 rounded-2xl bg-blue-50/50 border border-blue-100 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                <path d="M15 7v2a4 4 0 01-4 4H9.882l-3.333 3.333A1 1 0 015 15.667V14a3 3 0 01-3-3V7a2 2 0 012-2h2V4a2 2 0 012-2h9a2 2 0 012 2v6a2 2 0 01-2 2h-1v-4a1 1 0 00-1-1z" />
              </svg>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed font-medium">
              {answer}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
