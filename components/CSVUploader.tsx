"use client"

import Papa from "papaparse"
import { useState } from "react"
import { logger } from "@/lib/logger"

interface CSVUploaderProps {
  onData: (data: Record<string, unknown>[]) => void;
  onFileName: (name: string) => void;
}

export default function CSVUploader({ onData, onFileName }: CSVUploaderProps) {
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = (file: File) => {
    if (!file) return

    if (file.size > 2 * 1024 * 1024) {
      setError("File too large (> 2MB)");
      logger.warn("File upload rejected: too large", { fileName: file.name, size: file.size });
      return;
    }

    if (!file.name.endsWith(".csv")) {
      setError("Please upload a valid .csv file");
      logger.warn("File upload rejected: invalid type", { fileName: file.name });
      return;
    }

    setError(null);
    onFileName(file.name);

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results: Papa.ParseResult<Record<string, unknown>>) => {
        onData(results.data)
      },
      error: (err: Error) => {
        setError(`Error parsing CSV: ${err.message}`);
      }
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file);
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  }

  return (
    <div className="flex flex-col gap-4">
      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-8 transition-all duration-300 flex flex-col items-center justify-center gap-4
          ${isDragging 
            ? "border-blue-500 bg-blue-50/50 scale-[1.02]" 
            : "border-slate-200 hover:border-blue-400 hover:bg-slate-50"}`}
      >
        <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors
          ${isDragging ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500"}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-sm font-bold text-slate-900 leading-tight">Click to upload or drag & drop</p>
          <p className="text-xs text-slate-500 mt-1 font-medium">CSV files only (max 2MB)</p>
        </div>
        <input 
          type="file" 
          accept=".csv" 
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>
      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs font-bold">{error}</p>
        </div>
      )}
    </div>
  )
}
