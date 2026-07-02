import React from 'react';
import { College } from '../types';
import { MapPin, Star, Trophy, ArrowRight, DollarSign, Building } from 'lucide-react';

interface CollegeGridProps {
  colleges: College[];
  onViewDetails: (college: College) => void;
  onApplyCollege: (collegeName: string) => void;
}

export default function CollegeGrid({ colleges, onViewDetails, onApplyCollege }: CollegeGridProps) {
  return (
    <section id="colleges" className="py-16 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Featured Partner <span className="text-blue-600">Colleges & Universities</span>
          </h2>
          <p className="mt-4 text-lg text-slate-500 font-light">
            Explore India's premier academic institutions where we guarantee reliable admission guidance and direct counseling services.
          </p>
          <div className="mt-4 h-1.5 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* Empty state if search returns nothing */}
        {colleges.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200 max-w-xl mx-auto">
            <Building className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800">No colleges matched your search</h3>
            <p className="text-slate-500 mt-2">Try searching for other terms like "IIT", "VIT", "Pune", or "Medical"</p>
          </div>
        ) : (
          /* College Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {colleges.map((college) => (
              <div
                key={college.id}
                className="group flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
                id={`college-card-${college.id}`}
              >
                {/* College Image and Badges */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={college.image}
                    alt={college.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-md">
                    {college.type}
                  </span>
                  {/* Rating Badge */}
                  <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                    <span>{college.rating}</span>
                  </span>
                  
                  {/* Floating Rank Badge */}
                  <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-teal-300 text-xs font-bold px-3 py-1 rounded-md flex items-center gap-1 border border-teal-500/30">
                    <Trophy className="h-3.5 w-3.5" />
                    <span>{college.rank}</span>
                  </div>
                </div>

                {/* College Content */}
                <div className="p-6 flex flex-col flex-grow text-left space-y-4">
                  
                  {/* Title & Logo */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors leading-tight line-clamp-2">
                      {college.name}
                    </h3>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                    <MapPin className="h-4 w-4 shrink-0 text-blue-500" />
                    <span className="truncate">{college.location}</span>
                  </div>

                  <div className="h-[1px] bg-slate-100" />

                  {/* Highlight Placement Stats */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3.5 rounded-2xl">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Average Package</span>
                      <p className="font-extrabold text-blue-700 text-sm sm:text-base">{college.averagePackage}</p>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Highest Package</span>
                      <p className="font-extrabold text-slate-800 text-sm sm:text-base">{college.highestPackage}</p>
                    </div>
                  </div>

                  {/* Courses Tagline */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Popular Courses:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {college.coursesOffered.slice(0, 3).map((course, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-700 text-[11px] font-semibold px-2 py-0.5 rounded-md">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Action Buttons */}
                  <div className="pt-4 mt-auto grid grid-cols-2 gap-3">
                    <button
                      onClick={() => onViewDetails(college)}
                      className="w-full border border-blue-600 text-blue-600 rounded-lg py-3 px-4 text-xs sm:text-sm font-bold hover:bg-blue-50/50 transition-colors cursor-pointer text-center"
                      id={`view-details-${college.id}`}
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => onApplyCollege(college.name)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-xs sm:text-sm transition-all cursor-pointer text-center shadow-sm hover:shadow-md flex items-center justify-center gap-1 group"
                      id={`apply-now-${college.id}`}
                    >
                      <span>Book Seat</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
