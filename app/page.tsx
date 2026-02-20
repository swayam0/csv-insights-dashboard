"use client"

import { useState } from "react"
import CSVUploader from "@/components/CSVUploader"
import DataPreview from "@/components/DataPreview"
import ChartView from "@/components/ChartView"
import InsightsPanel from "@/components/InsightsPanel"
import QueryInterface from "@/components/QueryInterface"
import { generateDatasetSummary } from "@/lib/csvUtils"
import { DatasetSummary } from "@/types"

export default function Home() {
  const [data, setData] = useState<Record<string, unknown>[]>([])
  const [fileName, setFileName] = useState("")
  const [selectedColumn, setSelectedColumn] = useState("")
  const [insights, setInsights] = useState("")
  const [reportId, setReportId] = useState<string | null>(null)
  const [datasetSummary, setDatasetSummary] = useState<DatasetSummary | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    const summary = generateDatasetSummary(data)
    setDatasetSummary(summary)
    if (!summary) return

    setLoading(true)
    setError(null)

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify({
          fileName: fileName || "uploaded.csv",
          datasetSummary: summary,
        }),
        headers: { "Content-Type": "application/json" },
      })

      if (!res.ok) {
        let errorMessage = "Failed to generate insights";
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const errData = await res.json();
          errorMessage = errData.error || errorMessage;
        } else if (res.status === 429) {
          errorMessage = "AI Rate Limit Exceeded: Please wait a moment before trying again.";
        } else {
          errorMessage = `Server error (${res.status}). Please check environment variables.`;
        }
        throw new Error(errorMessage);
      }

      const result = await res.json()
      setInsights(result.insights)
      setReportId(result.id)
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-16 text-center lg:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6 animate-in fade-in zoom-in duration-700">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">AI-Powered Data Intelligence</span>
        </div>
        <h1 className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6 animate-in fade-in slide-in-from-top-4 duration-700">
          Unlock Insights from <br />
          <span className="text-gradient">Your CSV Data</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl font-medium leading-relaxed animate-in fade-in slide-in-from-top-6 duration-700 delay-100">
          Upload any dataset and let our AI models discover trends, detect anomalies, and visualize metrics instantly.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Left Column - Controls */}
        <div className="lg:col-span-1 space-y-8 animate-in fade-in slide-in-from-left-8 duration-700 delay-200">
          <div className="glass p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 -m-4 w-24 h-24 bg-blue-50 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors duration-500" />
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <span className="w-6 h-6 bg-slate-100 rounded-lg flex items-center justify-center text-slate-900 font-bold">1</span>
              Upload Dataset
            </h2>
            <CSVUploader onData={setData} onFileName={setFileName} />
          </div>

          {data.length > 0 && (
            <div className="glass p-8 rounded-3xl relative overflow-hidden animate-in fade-in zoom-in duration-500">
              <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <span className="w-6 h-6 bg-slate-100 rounded-lg flex items-center justify-center text-slate-900 font-bold">2</span>
                Analyze Metrics
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Visualization Target</label>
                  <select
                    value={selectedColumn}
                    onChange={(e) => setSelectedColumn(e.target.value)}
                    className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-3.5 border transition-all appearance-none cursor-pointer hover:border-blue-300"
                  >
                    <option value="">Select a numeric column</option>
                    {Object.keys(data[0]).filter(col => {
                      const values = data.map(row => parseFloat(row[col] as string));
                      return values.some(v => !isNaN(v));
                    }).map((col) => (
                      <option key={col} value={col}>
                        {col}
                      </option>
                    ))}
                  </select>
                </div>
                
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className={`group relative w-full py-4 px-6 rounded-2xl font-black text-sm transition-all shadow-xl flex items-center justify-center gap-3 overflow-hidden
                    ${loading 
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                      : "bg-slate-900 text-white hover:bg-slate-800 hover:-translate-y-1 active:scale-95"}`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <span>Generate AI Insights</span>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
                {error && (
                  <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
                    <p className="text-xs font-bold text-center">{error}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {data.length > 0 && (
            <QueryInterface summary={datasetSummary} />
          )}
        </div>

        {/* Right Column - Results */}
        <div className="lg:col-span-2 space-y-10 animate-in fade-in slide-in-from-right-8 duration-700 delay-300">
          {data.length > 0 ? (
            <div className="space-y-8">
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <DataPreview data={data} />
              </div>
              {selectedColumn && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
                  <ChartView data={data} column={selectedColumn} />
                </div>
              )}
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                <InsightsPanel insights={insights} reportId={reportId} />
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] glass rounded-[2.5rem] flex flex-col items-center justify-center text-slate-400 p-12 text-center group">
              <div className="w-24 h-24 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-300 group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4-4m4 4v12" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Ready to explore?</h3>
              <p className="max-w-xs text-slate-500 font-medium">Upload a CSV file in the sidebar to begin your data-driven journey.</p>
              
              <div className="mt-12 grid grid-cols-2 gap-4 w-full max-w-sm">
                <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
                  <div className="text-xs font-black text-slate-400 uppercase mb-1">Fast</div>
                  <div className="text-sm font-bold text-slate-700">Instant Reports</div>
                </div>
                <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
                  <div className="text-xs font-black text-slate-400 uppercase mb-1">Smart</div>
                  <div className="text-sm font-bold text-slate-700">AI Trends</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
