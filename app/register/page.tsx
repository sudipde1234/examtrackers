'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface FormData {
  fullName: string;
  studentClass: string;
  section: string;
  rollNumber: string;
  phone: string;
  email: string;
}

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    studentClass: '',
    section: '',
    rollNumber: '',
    phone: '',
    email: '',
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field as the user types
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Partial<FormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter the student full name.';
    }
    if (!formData.studentClass) {
      newErrors.studentClass = 'Please select a class (5–12).';
    }
    if (!formData.section) {
      newErrors.section = 'Please select a section.';
    }
    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = 'Please enter the roll number.';
    }
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = 'Please enter a valid email address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulated submit delay until we connect Gmail / Google Sheets / Supabase
    setTimeout(() => {
      console.log('Student Data Submitted:', formData);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      studentClass: '',
      section: '',
      rollNumber: '',
      phone: '',
      email: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex flex-col justify-between text-slate-800 font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-20 w-full bg-white/85 backdrop-blur-md border-b border-indigo-100/80 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-200">
              <svg
                className="w-5 h-5 text-white"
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
              <span className="text-base sm:text-lg font-extrabold bg-gradient-to-r from-orange-500 via-pink-500 via-purple-600 to-orange-500 bg-clip-text text-transparent animate-text-shimmer">
                Smart Learn Education
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                examtrackers.in
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-800 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            &larr; Back Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <section className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-xl bg-white/95 backdrop-blur rounded-2xl shadow-lg shadow-indigo-100/70 border border-indigo-100 p-6 sm:p-8">
          {isSubmitted ? (
            /* Confirmation / Success Card */
            <div className="text-center py-6">
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <svg
                  className="w-9 h-9"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
                Details Submitted!
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mb-6">
                Thank you, <strong className="text-slate-900">{formData.fullName}</strong>. Your information for{' '}
                <strong>
                  Class {formData.studentClass} - {formData.section} (Roll {formData.rollNumber})
                </strong>{' '}
                has been recorded.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold shadow-md hover:opacity-95 transition-opacity"
                >
                  Submit Another Entry
                </button>
                <Link
                  href="/"
                  className="px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-slate-200 transition-colors"
                >
                  Return Home
                </Link>
              </div>
            </div>
          ) : (
            /* Student Data Form */
            <>
              <div className="text-center mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-2">
                  Student Registration
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Student Data Form
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Please fill in your accurate school details below.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Student Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g., Aarav Das"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                      errors.fullName
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-200'
                        : 'border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Class & Section Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Class <span className="text-rose-500">*</span>
                    </label>
                    <select
                      name="studentClass"
                      value={formData.studentClass}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                        errors.studentClass
                          ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-200'
                          : 'border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
                      }`}
                    >
                      <option value="">Select Class</option>
                      {[5, 6, 7, 8, 9, 10, 11, 12].map((cls) => (
                        <option key={cls} value={cls}>
                          Class {cls}
                        </option>
                      ))}
                    </select>
                    {errors.studentClass && (
                      <p className="text-xs text-rose-600 mt-1">
                        {errors.studentClass}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Section <span className="text-rose-500">*</span>
                    </label>
                    <select
                      name="section"
                      value={formData.section}
                      onChange={handleChange}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                        errors.section
                          ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-200'
                          : 'border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
                      }`}
                    >
                      <option value="">Select Section</option>
                      {['A', 'B', 'C', 'D', 'E'].map((sec) => (
                        <option key={sec} value={sec}>
                          Section {sec}
                        </option>
                      ))}
                    </select>
                    {errors.section && (
                      <p className="text-xs text-rose-600 mt-1">{errors.section}</p>
                    )}
                  </div>
                </div>

                {/* Roll Number & Contact Phone Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Roll Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="rollNumber"
                      value={formData.rollNumber}
                      onChange={handleChange}
                      placeholder="e.g., 14"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                        errors.rollNumber
                          ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-200'
                          : 'border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
                      }`}
                    />
                    {errors.rollNumber && (
                      <p className="text-xs text-rose-600 mt-1">
                        {errors.rollNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Parent / Contact No. <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                        errors.phone
                          ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-200'
                          : 'border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Email (Optional) */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Email Address{' '}
                    <span className="text-xs font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g., parent@gmail.com"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
                      errors.email
                        ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-200'
                        : 'border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-600 mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-200 hover:shadow-xl hover:opacity-95 transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Student Details'
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-indigo-100/80 bg-white/70 py-4 px-4 text-center">
        <p className="text-xs font-medium text-slate-500">
          &copy; {new Date().getFullYear()} Smart Learn Education &bull; examtrackers.in
        </p>
      </footer>
    </main>
  );
}