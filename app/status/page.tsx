"use client"

import { useEffect, useState } from "react"
import { SystemStatus } from "@/types"

interface StatusCardProps {
  name: string;
  value: string;
  icon: React.ReactNode;
  idx: number;
}

const StatusCard = ({ name, value, icon, idx }: StatusCardProps) => {
  const isOk = value === "ok" || value === "connected" || value === "reachable";
  const isRateLimited = value === "rate limited";

  let statusColor = "bg-red-50 text-red-600 border-red-100";
  let dotColor = "bg-red-500";
  let glowColor = "shadow-red-200";

  if (isOk) {
    statusColor = "bg-green-50 text-green-600 border-green-100";
    dotColor = "bg-green-500";
    glowColor = "shadow-green-200";
  } else if (isRateLimited) {
    statusColor = "bg-amber-50 text-amber-600 border-amber-100";
    dotColor = "bg-amber-500";
    glowColor = "shadow-amber-200";
  }

  return (
    <div 
      className="glass p-8 rounded-3xl flex items-center justify-between group transform transition-all hover:-translate-y-1 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700"
      style={{ animationDelay: `${idx * 100}ms` }}
    >
      <div className="flex items-center gap-6">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-sm transition-transform group-hover:scale-110 ${statusColor}`}>
          {icon}
        </div>
        <div>
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{name}</h3>
          <p className="text-xl font-black text-slate-900 tracking-tight">
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </p>
        </div>
      </div>
      <div className="relative">
        <div className={`w-4 h-4 ${dotColor} rounded-full shadow-lg ${glowColor} ${isOk ? 'animate-pulse' : ''}`} />
      </div>
    </div>
  );
};

export default function StatusPage() {
  const [status, setStatus] = useState<SystemStatus | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/status")
      .then(res => res.json())
      .then(data => setStatus(data))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-6 animate-in fade-in zoom-in duration-700">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Real-time Service Monitoring</span>
        </div>
        <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4 animate-in fade-in slide-in-from-top-4 duration-700">
          System <span className="text-gradient">Health</span>
        </h1>
        <p className="text-lg text-slate-500 font-medium animate-in fade-in slide-in-from-top-6 duration-700 delay-100">
          Monitoring the heartbeat of our backend, database, and AI engine.
        </p>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-slate-100 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : status && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatusCard 
            idx={1}
            name="API Cluster" 
            value={status.backend} 
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
              </svg>
            }
          />
          <StatusCard 
            idx={2}
            name="Supabase Instance" 
            value={status.database} 
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            }
          />
          <StatusCard 
            idx={3}
            name="Gemini Engine" 
            value={status.llm} 
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            }
          />
        </div>
      )}

      <div className="mt-16 glass-dark p-12 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
        <div className="absolute top-0 right-0 -m-12 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="w-20 h-20 bg-blue-500/20 rounded-3xl flex items-center justify-center shrink-0 border border-blue-500/30">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-black mb-4 tracking-tight">Technical Architecture</h2>
            <p className="text-lg text-slate-300 leading-relaxed font-medium">
              Our monitoring stack performs passive checks across our distributed services. 
              Heartbeats take less than 200ms and verify connectivity, key permissions, and service availability in real-time.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
