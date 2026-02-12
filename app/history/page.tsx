"use client"

import { useEffect, useState } from "react"
import { Report } from "@/types"

export default function HistoryPage() {
  const [reports, setReports] = useState<Report[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/reports")
      .then(res => res.json())
      .then(data => {
        setReports(data.reports || [])
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 mb-6 animate-in fade-in zoom-in duration-700">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Generated Reports History</span>
        </div>
        <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4 animate-in fade-in slide-in-from-top-4 duration-700">
          Last <span className="text-gradient">5 Reports</span>
        </h1>
        <p className="text-lg text-slate-500 font-medium animate-in fade-in slide-in-from-top-6 duration-700 delay-100">
          Access your recent AI-generated insights across all uploaded files.
        </p>
      </header>

      {loading ? (
        <div className="space-y-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 bg-slate-100 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-32 glass rounded-[2.5rem] animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center mb-6 mx-auto">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-black text-slate-900 mb-2">No history yet</h3>
          <p className="text-slate-500 font-medium">Generate your first insight on the Home page to see it here.</p>
        </div>
      ) : (
        <div className="grid gap-8">
          {reports.map((report, idx) => (
            <div 
              key={report.id}
              className="group glass p-10 rounded-3xl relative overflow-hidden transition-all hover:-translate-y-1 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="absolute top-0 right-0 -m-6 w-32 h-32 bg-blue-50/50 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors duration-500" />
              
              <div className="flex flex-col sm:flex-row justify-between items-start mb-8 gap-4 relative z-10">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">
                    {report.file_name}
                  </h2>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-md border border-blue-100">
                      Completed
                    </div>
                    <span className="text-xs text-slate-400 font-bold flex items-center gap-1">
                      {new Date(report.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
                <div className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest py-2 px-4 rounded-xl shadow-lg">
                  Report #{idx + 1}
                </div>
              </div>
              
              <div className="bg-white/40 border border-white/50 p-8 rounded-2xl shadow-inner-sm relative z-10">
                <div className="text-slate-700 leading-relaxed font-medium whitespace-pre-wrap max-h-80 overflow-y-auto pr-4 scrollbar-thin">
                  {report.summary}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
