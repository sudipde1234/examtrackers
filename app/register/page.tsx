'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface FormData {
  fullName: string;
  studentClass: string;
  otherClass: string;
  board: string;
  otherBoard: string;
  schoolName: string;
  section: string;
  rollNumber: string;
  phone: string;
  email: string;
}

const CLASS_OPTIONS = [
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'College / Undergraduate',
  'Postgraduate',
  'Other',
];

const BOARD_OPTIONS = [
  'CBSE',
  'ICSE / ISC',
  'WBBSE (West Bengal Secondary)',
  'WBCHSE (West Bengal Higher Secondary)',
  'State Board (Other)',
  'NIOS (National Open School)',
  'IB / IGCSE',
  'University / Autonomous College',
  'Other',
];

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    studentClass: '',
    otherClass: '',
    board: '',
    otherBoard: '',
    schoolName: '',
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

    // Allow only digits for mobile number (max 10)
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error for this field as the user edits
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Partial<FormData> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter the full student name (min 2 letters).';
    }

    if (!formData.studentClass) {
      newErrors.studentClass = 'Please select your Class / Level.';
    } else if (formData.studentClass === 'Other' && !formData.otherClass.trim()) {
      newErrors.otherClass = 'Please specify your Class / Level.';
    }

    if (!formData.board) {
      newErrors.board = 'Please select your Board / University.';
    } else if (formData.board === 'Other' && !formData.otherBoard.trim()) {
      newErrors.otherBoard = 'Please specify your Board / University.';
    }

    if (!formData.schoolName.trim()) {
      newErrors.schoolName = 'Please enter your School / College name.';
    }

    if (!formData.section.trim()) {
      newErrors.section = 'Please select or enter a Section / Stream.';
    }

    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = 'Please enter your Roll Number.';
    }

    // Strict Indian 10-digit mobile number validation (starts with 6-9)
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile number is required.';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone =
        'Enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.';
    }

    // Optional email validation (checks format only if provided)
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())
    ) {
      newErrors.email = 'Please enter a valid email address (e.g., name@gmail.com).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const finalPayload = {
      ...formData,
      finalClass:
        formData.studentClass === 'Other'
          ? formData.otherClass.trim()
          : formData.studentClass,
      finalBoard:
        formData.board === 'Other' ? formData.otherBoard.trim() : formData.board,
    };

    // Simulated submit delay until we connect Gmail / Google Sheets / Supabase
    setTimeout(() => {
      console.log('Student Data Submitted:', finalPayload);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      studentClass: '',
      otherClass: '',
      board: '',
      otherBoard: '',
      schoolName: '',
      section: '',
      rollNumber: '',
      phone: '',
      email: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  const displayClass =
    formData.studentClass === 'Other'
      ? formData.otherClass
      : formData.studentClass;
  const displayBoard =
    formData.board === 'Other' ? formData.otherBoard : formData.board;

  const inputClass = (fieldError?: string) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all ${
      fieldError
        ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-200'
        : 'border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100'
    }`;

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
        <div className="w-full max-w-2xl bg-white/95 backdrop-blur rounded-2xl shadow-lg shadow-indigo-100/70 border border-indigo-100 p-6 sm:p-8">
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
              <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed">
                Thank you,{' '}
                <strong className="text-slate-900">{formData.fullName}</strong>.
                <br />
                Registered for{' '}
                <strong>
                  {displayClass} ({displayBoard})
                </strong>{' '}
                at <strong>{formData.schoolName}</strong>.
                <br />
                Section/Stream: <strong>{formData.section}</strong> &bull; Roll:{' '}
                <strong>{formData.rollNumber}</strong>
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
                  All fields marked with <span className="text-rose-500">*</span>{' '}
                  are required.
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
                    className={inputClass(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Class / Level & Board Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Class / Level <span className="text-rose-500">*</span>
                    </label>
                    <select
                      name="studentClass"
                      value={formData.studentClass}
                      onChange={handleChange}
                      className={inputClass(errors.studentClass)}
                    >
                      <option value="">Select Class / Level</option>
                      {CLASS_OPTIONS.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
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
                      Board / University <span className="text-rose-500">*</span>
                    </label>
                    <select
                      name="board"
                      value={formData.board}
                      onChange={handleChange}
                      className={inputClass(errors.board)}
                    >
                      <option value="">Select Board</option>
                      {BOARD_OPTIONS.map((brd) => (
                        <option key={brd} value={brd}>
                          {brd}
                        </option>
                      ))}
                    </select>
                    {errors.board && (
                      <p className="text-xs text-rose-600 mt-1">{errors.board}</p>
                    )}
                  </div>
                </div>

                {/* Conditional "Other" Inputs */}
                {(formData.studentClass === 'Other' ||
                  formData.board === 'Other') && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {formData.studentClass === 'Other' && (
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">
                          Specify Class / Course{' '}
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="otherClass"
                          value={formData.otherClass}
                          onChange={handleChange}
                          placeholder="e.g., Diploma, Banking Prep"
                          className={inputClass(errors.otherClass)}
                        />
                        {errors.otherClass && (
                          <p className="text-xs text-rose-600 mt-1">
                            {errors.otherClass}
                          </p>
                        )}
                      </div>
                    )}

                    {formData.board === 'Other' && (
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">
                          Specify Board / University{' '}
                          <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="otherBoard"
                          value={formData.otherBoard}
                          onChange={handleChange}
                          placeholder="e.g., MAKAUT, CU, WBUT"
                          className={inputClass(errors.otherBoard)}
                        />
                        {errors.otherBoard && (
                          <p className="text-xs text-rose-600 mt-1">
                            {errors.otherBoard}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* School / College Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    School / College Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="schoolName"
                    value={formData.schoolName}
                    onChange={handleChange}
                    placeholder="e.g., Narayana School, Mohispota"
                    className={inputClass(errors.schoolName)}
                  />
                  {errors.schoolName && (
                    <p className="text-xs text-rose-600 mt-1">
                      {errors.schoolName}
                    </p>
                  )}
                </div>

                {/* Section / Stream & Roll Number Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Section / Stream <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="section"
                      value={formData.section}
                      onChange={handleChange}
                      placeholder="e.g., A, Science, B.Com"
                      className={inputClass(errors.section)}
                    />
                    {errors.section && (
                      <p className="text-xs text-rose-600 mt-1">
                        {errors.section}
                      </p>
                    )}
                  </div>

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
                      className={inputClass(errors.rollNumber)}
                    />
                    {errors.rollNumber && (
                      <p className="text-xs text-rose-600 mt-1">
                        {errors.rollNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Mobile & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      className={inputClass(errors.phone)}
                    />
                    {errors.phone && (
                      <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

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
                      placeholder="e.g., student@gmail.com"
                      className={inputClass(errors.email)}
                    />
                    {errors.email && (
                      <p className="text-xs text-rose-600 mt-1">{errors.email}</p>
                    )}
                  </div>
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