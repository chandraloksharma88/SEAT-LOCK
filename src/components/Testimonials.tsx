import React from 'react';
import { Testimonial } from '../types';
import { Star, Quote, CheckCircle } from 'lucide-react';

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section className="py-16 bg-white border-t border-slate-50 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Trusted by Thousands of <span className="text-blue-600">Successful Students</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 font-light">
            Read real-life verification stories of students who locked in their seats at India's top academic destinations with our assistance.
          </p>
          <div className="mt-4 h-1.5 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-shadow"
              id={`testimonial-card-${t.id}`}
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-blue-600/10 shrink-0" />
              
              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                {/* Feedback */}
                <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed italic">
                  "{t.feedback}"
                </p>
              </div>

              {/* Student Metadata */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100 shrink-0">
                <img
                  src={t.avatar}
                  alt={t.studentName}
                  className="h-11 w-11 rounded-full object-cover border-2 border-white shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                    <span>{t.studentName}</span>
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                  </h4>
                  <p className="text-[11px] text-slate-500 font-semibold">
                    Admitted to {t.collegeName} • {t.courseName}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
