import { supabase } from "@/lib/supabase"
import { Report } from "@/types"
import { notFound } from "next/navigation"

interface ReportPageProps {
  params: Promise<{ id: string }>
}

export default async function ReportPage({ params }: ReportPageProps) {
  const { id } = await params

  const { data: report, error } = await supabase
    .from("reports")
    .select("*")
    .eq("id", id)
    .single()

  if (error || !report) {
    notFound()
  }

  const typedReport = report as Report

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="px-8 py-10 border-b border-slate-100 bg-slate-900 text-white">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-black tracking-tight">Data Intelligence Report</h1>
                <p className="text-slate-400 mt-2 font-medium">
                  File: <span className="text-blue-400">{typedReport.file_name}</span> • 
                  Generated: {new Date(typedReport.created_at).toLocaleDateString()}
                </p>
              </div>
              <button 
                onClick={() => window.print()} 
                className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all font-bold text-sm print:hidden"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print to PDF
              </button>
            </div>
          </div>
          
          <div className="p-10">
            <div className="prose prose-slate max-w-none prose-p:text-slate-700 prose-headings:text-slate-900 prose-strong:text-blue-600 prose-ul:list-disc">
              <div className="text-slate-700 leading-relaxed whitespace-pre-wrap font-medium animate-in fade-in slide-in-from-bottom-4 duration-700">
                {typedReport.summary}
              </div>
            </div>
          </div>

          <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
              Powered by CSV Insights Dashboard & Gemini AI
            </p>
          </div>
        </div>
        
        <div className="mt-8 text-center print:hidden">
          <a href="/" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">
            ← Back to Dashboard
          </a>
        </div>
      </div>
    </div>
  )
}
