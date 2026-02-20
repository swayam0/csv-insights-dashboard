import ErrorBoundary from "@/components/ErrorBoundary";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CSV Insights Dashboard",
  description: "AI-powered data analysis for your CSV files.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans bg-slate-50 min-h-screen flex flex-col selection:bg-blue-100 selection:text-blue-900`}>
        <nav className="sticky top-0 z-50 glass border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-2xl">🅱</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-tight text-gradient">
                    CSV Insights
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1">
                    AI Dashboard
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="hidden md:flex gap-8">
                  <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-all hover:-translate-y-0.5">Home</Link>
                  <Link href="/history" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-all hover:-translate-y-0.5">History</Link>
                  <Link href="/status" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-all hover:-translate-y-0.5">Status</Link>
                  <Link href="/about" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-all hover:-translate-y-0.5">About</Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <main className="flex-grow">
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
        </main>

      </body>
    </html>
  );
}
