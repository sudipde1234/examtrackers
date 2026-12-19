import Link from 'next/link';
import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex flex-col justify-between text-slate-800 font-sans selection:bg-indigo-200">
      {/* Decorative Background Blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-blue-300/30 to-indigo-300/30 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-bl from-fuchsia-300/25 to-purple-300/25 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-r from-emerald-300/25 to-cyan-300/25 blur-3xl" />
      </div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-20 w-full bg-white/80 backdrop-blur-md border-b border-indigo-100/80 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2.5">
            {/* Colorful Logo Icon */}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-200 shrink-0">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.2}
                  d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
             <span className="text-lg sm:text-xl font-extrabold bg-gradient-to-r from-orange-500 via-pink-500 via-purple-600 to-orange-500 bg-clip-text text-transparent animate-text-shimmer">
                Smart Learn Education
              </span>
              <span className="text-[11px] font-medium text-slate-500 tracking-wide">
                examtrackers.in
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Portal Live
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
              Classes 1–12 , College & Others..
            </span>
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-16">
        <div className="max-w-5xl w-full mx-auto text-center">
          {/* Welcome Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-indigo-100 text-xs sm:text-sm font-semibold text-indigo-700 mb-6">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 animate-ping" />
            <span>Welcome to the Official Assessment Platform</span>
          </div>

      {/* Main Colorful Heading */}
          <h1 className="font-extrabold tracking-tight leading-tight mb-5">
            <span className="block whitespace-nowrap text-[1.65rem] sm:text-5xl lg:text-6xl bg-gradient-to-r from-orange-500 via-pink-500 via-purple-600 to-orange-500 bg-clip-text text-transparent pb-1 animate-text-shimmer">
              Smart Learn Education
            </span>
            <span className="block text-xl sm:text-3xl lg:text-4xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent mt-1 sm:mt-2">
              AI-Powered Student Assessment Portal
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed mb-8">
            Smart question banks, automated evaluations, and instant performance tracking —
            designed seamlessly for mobile phones, tablets, and computers.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-12">
          <Link
              href="/register"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-200 hover:shadow-xl hover:opacity-95 transition-all text-center"
            >
              Student Portal &rarr;
            </Link>
            <button
              disabled
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-indigo-700 font-semibold text-sm sm:text-base border-2 border-indigo-200 shadow-sm hover:bg-indigo-50 transition-all cursor-not-allowed"
            >
              Teacher Dashboard (Coming Soon)
            </button>
          </div>

          {/* Colorful Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 text-left">
            {/* Card 1 */}
            <div className="group bg-white/90 backdrop-blur rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex items-center justify-center mb-4 shadow-md shadow-blue-100">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                Smart Question Banks
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                AI-crafted, syllabus-aligned assessments tailored across Classes 5 to 12 with adaptive difficulty levels.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group bg-white/90 backdrop-blur rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center mb-4 shadow-md shadow-purple-100">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                Automated Evaluations
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Instant, accurate grading the moment a test is submitted, complete with clear explanations for every answer.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group bg-white/90 backdrop-blur rounded-2xl p-6 border border-emerald-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center mb-4 shadow-md shadow-emerald-100">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                Instant Performance Tracking
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Visual scorecards, grade badges, and topic-wise analytics that help students and teachers spot strengths fast.
              </p>
            </div>
          </div>
{/* How It Works - 3 Step Strip */}
          <div className="mt-12 sm:mt-14 bg-white/85 backdrop-blur rounded-2xl p-6 sm:p-8 border border-indigo-100/80 shadow-sm text-left">
            <div className="text-center mb-6 sm:mb-8">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-2">
                Simple Process
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                How It Works
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Step 1 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-md shadow-orange-100">
                  1
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    Enter Details / Sign In
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Simple Roll Number and Class selection (5–12). No complicated email signup required.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-md shadow-blue-100">
                  2
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    Take the Test
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Timed, mobile-friendly questions with automatic progress saving on every click.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-md shadow-emerald-100">
                  3
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    Instant Scorecard
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    View immediate marks, grade badges, and clear explanations for every answer.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Device Readiness Strip */}
          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-3 rounded-2xl bg-white/80 border border-slate-200/80 text-xs sm:text-sm font-medium text-slate-600 shadow-sm">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Mobile Ready
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Tablet Ready
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-500" />
              Desktop Ready
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Secure HTTPS
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-indigo-100/80 bg-white/70 backdrop-blur py-5 px-4 text-center">
        <p className="text-xs sm:text-sm font-medium text-slate-600">
          &copy; {new Date().getFullYear()} <span className="font-semibold text-indigo-700">Smart Learn Education</span> &bull; examtrackers.in
        </p>
        <p className="text-[11px] text-slate-400 mt-1">
          AI-Powered Student Assessment Portal
        </p>
      </footer>
    </main>
  );
}