import React, { useEffect } from 'react';
import { College } from '../types';
import { X, Calendar, MapPin, Award, ShieldAlert, GraduationCap, ArrowRight, TrendingUp, CheckCircle } from 'lucide-react';

interface CollegeDetailsModalProps {
  college: College | null;
  onClose: () => void;
  onApply: (collegeName: string) => void;
}

export default function CollegeDetailsModal({ college, onClose, onApply }: CollegeDetailsModalProps) {
  // Prevent background scrolling when open
  useEffect(() => {
    if (college) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [college]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!college) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Card */}
      <div 
        className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden z-10 border border-slate-200 transform scale-100 transition-all text-left flex flex-col max-h-[90vh]"
        id={`details-modal-${college.id}`}
      >
        
        {/* Top Banner Image & Close Button */}
        <div className="relative h-48 sm:h-64 overflow-hidden shrink-0">
          <img
            src={college.image}
            alt={college.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors cursor-pointer"
            id="modal-close-btn"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Heading overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <span className="bg-blue-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
              {college.type}
            </span>
            <h3 className="text-white text-xl sm:text-2xl font-bold mt-1.5 leading-tight">
              {college.name}
            </h3>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Established</span>
              <span className="text-sm font-bold text-slate-800 flex items-center gap-1.5 mt-1">
                <Calendar className="h-4 w-4 text-blue-500" />
                {college.established}
              </span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Campus Size</span>
              <span className="text-sm font-bold text-slate-800 flex items-center gap-1.5 mt-1">
                <MapPin className="h-4 w-4 text-blue-500" />
                {college.campusSize}
              </span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Average package</span>
              <span className="text-sm font-extrabold text-blue-600 flex items-center gap-1.5 mt-1">
                <TrendingUp className="h-4 w-4" />
                {college.averagePackage}
              </span>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">NIRF / Grade</span>
              <span className="text-sm font-bold text-teal-600 flex items-center gap-1.5 mt-1">
                <Award className="h-4 w-4" />
                {college.rank}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">About the College</h4>
            <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed">
              {college.description}
            </p>
          </div>

          {/* Key Highlights */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Key Academic Highlights</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {college.keyHighlights.map((hl, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Offered Courses */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Offered Target Courses</h4>
            <div className="flex flex-wrap gap-2">
              {college.coursesOffered.map((course, idx) => (
                <span key={idx} className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-blue-100">
                  {course}
                </span>
              ))}
            </div>
          </div>

          {/* Seat Guarantee advisory notice */}
          <div className="bg-blue-50/50 border border-slate-200 rounded-lg p-4 flex gap-3 text-sm">
            <GraduationCap className="h-6 w-6 text-blue-600 shrink-0" />
            <div className="space-y-1">
              <p className="font-bold text-slate-900">Official SEAT LOCK Advisory</p>
              <p className="text-slate-600 leading-relaxed text-xs">
                As a premium consultancy partner, we assist in direct admissions, counselling options strategy, quota analysis, and documentation. Fill out the application form to check your seat probability index instantly.
              </p>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 shrink-0 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <p className="text-xs text-slate-400 font-bold">Have questions?</p>
            <p className="text-slate-800 font-bold text-sm">Call SEAT LOCK Specialist: <span className="text-blue-600">7317240705</span></p>
          </div>
          <button
            onClick={() => {
              onApply(college.name);
              onClose();
            }}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 group"
            id="modal-apply-btn"
          >
            <span>Apply for Free Counseling</span>
            <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
}
