"use client"

import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in duration-700">
      <div className="max-w-3xl">
        <header className="mb-16">
          <div className="flex items-center gap-6 mb-8 group">
            <Link href="/" className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-slate-500 hover:bg-white hover:text-blue-600 transition-all hover:scale-110 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">
              About the <span className="text-gradient">Project</span>
            </h1>
          </div>
          <p className="text-xl text-slate-500 font-medium leading-relaxed animate-in fade-in slide-in-from-top-4 duration-700 delay-100">
            CSV Insights Dashboard is a professional, AI-powered tool designed to transform raw data into actionable intelligence through state-of-the-art LLM integration.
          </p>
        </header>

        <section className="space-y-12">
          <div className="glass p-10 rounded-[2.5rem] relative overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <div className="absolute top-0 right-0 -m-8 w-32 h-32 bg-blue-50 rounded-full blur-3xl group-hover:bg-blue-100 transition-colors duration-500" />
            <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-4">
              <span className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl shadow-inner">🌟</span>
              Project Vision
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              My goal for this dashboard was to go beyond a functional requirement and build a tool that feels <strong>premium</strong>. By combining <strong>Next.js 15+</strong>, <strong>Supabase</strong>, and <strong>Gemini 2.0 Flash</strong>, I've created a system that is not only fast and scalable but also provides genuine value through automated data storytelling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-dark p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group animate-in fade-in slide-in-from-left-8 duration-700 delay-300">
              <div className="absolute top-0 right-0 -m-8 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl" />
              <h2 className="text-2xl font-black mb-8 flex items-center gap-4 text-blue-400">
                <span className="w-10 h-10 bg-blue-900/50 text-blue-400 rounded-xl flex items-center justify-center text-xl border border-blue-500/20 shadow-lg">💼</span>
                Stack
              </h2>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2 h-2 bg-blue-400 rounded-full shrink-0 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                  <p className="text-slate-300 font-medium"><strong>Primary Skills</strong>: Next.js, TypeScript, React, PostgreSQL.</p>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-2 w-2 h-2 bg-blue-400 rounded-full shrink-0 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                  <p className="text-slate-300 font-medium"><strong>AI Engine</strong>: Advanced prompting and model fallback orchestration.</p>
                </li>
              </ul>
            </div>

            <div className="glass p-10 rounded-[2.5rem] flex flex-col animate-in fade-in slide-in-from-right-8 duration-700 delay-300">
              <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-4">
                <span className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-inner">📄</span>
                Links
              </h2>
              <div className="space-y-4 flex-grow">
                 <a href="https://drive.google.com/file/d/1HZb5yP5ew0ZaYpdDlPOpNCqNPgppuyCD/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between p-5 bg-white/50 rounded-[1.5rem] hover:bg-blue-600 hover:text-white transition-all border border-slate-100 hover:border-blue-500 shadow-sm hover:shadow-xl hover:-translate-y-1">
                  <span className="font-black text-sm uppercase tracking-wider">View Resume</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a href="https://github.com/swayam0" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between p-5 bg-white/50 rounded-[1.5rem] hover:bg-slate-900 hover:text-white transition-all border border-slate-100 hover:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1">
                  <span className="font-black text-sm uppercase tracking-wider">GitHub Profile</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a href="https://linkedin.com/in/swayam-awari" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between p-5 bg-white/50 rounded-[1.5rem] hover:bg-blue-700 hover:text-white transition-all border border-slate-100 hover:border-blue-600 shadow-sm hover:shadow-xl hover:-translate-y-1">
                  <span className="font-black text-sm uppercase tracking-wider">LinkedIn Profile</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-50 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-24 text-center">
          <p className="text-slate-400 text-sm font-bold italic max-w-lg mx-auto leading-relaxed">
            &quot;Thank you for reviewing my submission. I look forward to discussing how my skills in AI integration and full-stack development can contribute to your team.&quot;
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
          </div>
        </footer>
      </div>
    </div>
  )
}
