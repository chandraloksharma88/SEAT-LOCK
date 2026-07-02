import React from 'react';
import { Course } from '../types';
import { BookOpen, Clock, Award, ShieldCheck, GraduationCap, ChevronRight, DollarSign } from 'lucide-react';

interface CoursesGridProps {
  courses: Course[];
  onSelectCourse: (courseName: string) => void;
}

export default function CoursesGrid({ courses, onSelectCourse }: CoursesGridProps) {
  return (
    <section id="courses" className="py-16 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Explore Popular <span className="text-blue-600">Courses & Programs</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 font-light">
            Review comprehensive details on eligibility criteria, average annual fee, course duration, and major career trends before applying.
          </p>
          <div className="mt-4 h-1.5 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 p-6 flex flex-col text-left space-y-4 relative group"
              id={`course-card-${course.id}`}
            >
              {/* Header Info */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded-md">
                    {course.name}
                  </span>
                  <div className="text-slate-400 group-hover:text-blue-600 transition-colors">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="font-extrabold text-lg text-slate-900 group-hover:text-blue-600 transition-colors pt-1">
                  {course.fullName}
                </h3>
              </div>

              {/* Summary Description */}
              <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed line-clamp-3">
                {course.description}
              </p>

              {/* Mini Details List */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Clock className="h-4 w-4 text-blue-500 shrink-0" />
                  <span>Duration: <strong className="text-slate-900">{course.duration}</strong></span>
                </div>
                <div className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                  <Award className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                  <span>Eligibility: <span className="text-slate-900 font-normal">{course.eligibility}</span></span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <BookOpen className="h-4 w-4 text-blue-500 shrink-0" />
                  <span>Avg. Fees: <strong className="text-slate-900">{course.averageFee}</strong></span>
                </div>
              </div>

              <div className="h-[1px] bg-slate-100" />

              {/* Specializations Tag Cloud */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Popular Specializations</span>
                <div className="flex flex-wrap gap-1.5">
                  {course.popularSpecializations.slice(0, 3).map((spec, idx) => (
                    <span key={idx} className="bg-slate-50 text-slate-600 text-[10px] font-bold px-2 py-1 rounded-md border border-slate-100">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2 mt-auto">
                <button
                  onClick={() => onSelectCourse(course.name)}
                  className="w-full border border-blue-600 text-blue-600 rounded-lg py-3 px-4 text-xs sm:text-sm font-bold hover:bg-blue-50/50 transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5"
                  id={`course-apply-${course.id}`}
                >
                  <span>Select Course Options</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
