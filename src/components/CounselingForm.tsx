import React, { useState, useEffect } from 'react';
import { User, Phone, BookOpen, ShieldCheck, Clock, CheckCircle } from 'lucide-react';
import { COURSES } from '../data';

interface CounselingFormProps {
  onSubmitLead: (lead: { name: string; phone: string; course: string; preferredCollege: string }) => void;
  selectedCollegeName: string;
}

export default function CounselingForm({ onSubmitLead, selectedCollegeName }: CounselingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');
  const [preferredCollege, setPreferredCollege] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Sync preferred college from props when changed
  useEffect(() => {
    if (selectedCollegeName) {
      setPreferredCollege(selectedCollegeName);
    }
  }, [selectedCollegeName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name');
      return;
    }

    // Basic Indian phone validation
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    if (!course) {
      setError('Please select a course of interest');
      return;
    }

    // Call submit handler
    onSubmitLead({
      name: name.trim(),
      phone: cleanPhone,
      course,
      preferredCollege: preferredCollege.trim()
    });

    // Reset Form & Show Success state
    setSuccess(true);
    setName('');
    setPhone('');
    setCourse('');
    setPreferredCollege('');

    // Reset success alert after 5 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 6000);
  };

  return (
    <div 
      className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 lg:p-6 xl:p-8 sticky top-24"
      id="counseling-sidebar-card"
    >
      <div className="text-left space-y-4">
        
        {/* Title */}
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded uppercase tracking-wider">
            Seat Lock Assistance
          </span>
          <h3 className="text-lg font-bold text-blue-900 mt-2">
            Get Free Admission Counseling
          </h3>
          <p className="text-xs text-slate-500 font-light leading-relaxed">
            Fill out the official form below. Our certified admissions advisor will call you within <strong className="text-blue-600">15 minutes</strong>.
          </p>
        </div>

        {/* Success Alert */}
        {success ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-emerald-800 space-y-2 animate-pulse-subtle">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
              <span className="font-bold text-sm">Counseling Slot Reserved!</span>
            </div>
            <p className="text-xs text-emerald-700 leading-relaxed">
              We have received your application. A senior counselor will contact you shortly on your provided number.
            </p>
          </div>
        ) : null}

        {/* Error Alert */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-lg p-4 text-xs font-semibold leading-relaxed">
            {error}
          </div>
        )}

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          
          {/* Full Name */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
              Full Name *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none text-sm font-medium pl-10"
                id="counseling-name-input"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
              Phone Number *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-sm font-bold">
                +91
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter number"
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none text-sm font-medium pl-12"
                maxLength={10}
                id="counseling-phone-input"
              />
            </div>
          </div>

          {/* Course Selection */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
              Preferred Course *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <BookOpen className="h-4 w-4" />
              </span>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none text-sm font-medium pl-10 appearance-none cursor-pointer"
                id="counseling-course-dropdown"
              >
                <option value="">Choose Course</option>
                {COURSES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.fullName} ({c.name})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preferred College (Optional / Prefilled) */}
          <div>
            <label className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
              Preferred College / University
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={preferredCollege}
                onChange={(e) => setPreferredCollege(e.target.value)}
                placeholder="e.g. VIT Vellore, SIBM, KMC..."
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-100 outline-none text-sm font-medium pl-10"
                id="counseling-college-input"
              />
            </div>
            {selectedCollegeName && (
              <p className="text-[10px] text-blue-600 font-bold mt-1">
                Auto-filled from selection!
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-sm mt-2 hover:bg-blue-700 shadow-md transition-colors cursor-pointer"
            id="counseling-submit-btn"
          >
            Submit Request
          </button>
        </form>

        <div className="h-[1px] bg-slate-200 my-4" />

        {/* Trust elements */}
        <div className="space-y-2 text-[10px] text-slate-400">
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-blue-600 shrink-0" />
            <span>Response Time: &lt; 15 Mins (9AM - 9PM)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>12 Experts are online now</span>
          </div>
        </div>

      </div>
    </div>
  );
}
