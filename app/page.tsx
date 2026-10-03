import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col justify-between text-slate-800 font-sans">
      {/* Top Header */}
      <header className="w-full bg-white border-b border-slate-200 py-4 px-6 shadow-sm">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              examtrackers
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
              v1.0 Live
            </span>
          </div>
          <span className="text-sm font-medium text-slate-500">
            Narayana School, Mohispota
          </span>
        </div>
      </header>

      {/* Hero / Welcome Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-12">
        <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 text-blue-600 rounded-full mb-6">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            AI-Powered Student Assessment Portal
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed">
            Welcome to the official assessment platform for Classes 5 to 12. 
            Smart question banks, automated evaluations, and instant performance tracking.
          </p>

          {/* Quick status card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left mb-8 space-y-2">
            <div className="flex items-center space-x-2 text-sm text-slate-700">
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
              <span><strong>System Status:</strong> Operational</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-700">
              <span className="w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
              <span><strong>Target Campus:</strong> Mohispota, Kolkata</span>
            </div>
          </div>

          {/* Mock entry buttons for upcoming modules */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              disabled
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-all opacity-80 cursor-not-allowed text-sm"
            >
              Student Portal (Starting Module 4)
            </button>
            <button
              disabled
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-all cursor-not-allowed text-sm"
            >
              Teacher Login
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        &copy; {new Date().getFullYear()} examtrackers.in. All rights reserved.
      </footer>
    </main>
  );
}