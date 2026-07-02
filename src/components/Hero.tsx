import React from 'react';
import { Search, GraduationCap, ShieldCheck, Trophy, Sparkles } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit?: () => void;
}

export default function Hero({ searchQuery, onSearchChange, onSearchSubmit }: HeroProps) {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit();
    }
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-950 overflow-hidden min-h-[580px] flex items-center">
      {/* Absolute Student Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80&fit=crop"
          alt="Happy university students in college campus"
          className="w-full h-full object-cover object-center opacity-25 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-blue-950/80 to-blue-900/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_50%)]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-8 text-left space-y-6">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/20 px-4 py-1.5 rounded-full text-blue-300 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md animate-pulse-subtle">
              <Sparkles className="h-4 w-4" />
              <span>India's Most Trusted Admission Consultancy 2026</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Secure Your Seat at India's <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Top Universities</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-light">
              Don't leave your academic future to chance. Get verified, real-time guidance on seat matrices, cut-offs, fee structures, and guaranteed admission counseling.
            </p>

            {/* Search Bar Container */}
            <div className="max-w-2xl mt-8">
              <form onSubmit={handleFormSubmit} className="flex bg-white rounded-lg p-1 shadow-2xl group border border-slate-200/50">
                <div className="flex items-center pl-4 text-slate-400">
                  <Search className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search for your dream college, course or location..."
                  className="flex-1 px-3 py-3.5 outline-none text-slate-700 rounded-l-lg text-sm sm:text-base font-medium placeholder-slate-400 bg-transparent focus:ring-0"
                  id="dream-college-search-input"
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-8 py-3.5 rounded-md font-bold hover:bg-blue-700 transition-colors cursor-pointer text-sm sm:text-base shrink-0"
                  id="search-submit-btn"
                >
                  Search
                </button>
              </form>
              <div className="flex flex-wrap gap-2 mt-3 text-xs sm:text-sm text-slate-300 items-center">
                <span className="font-semibold text-slate-400">Popular:</span>
                {['IIT Delhi', 'VIT Vellore', 'SIBM Pune', 'KMC Manipal'].map((trend) => (
                  <button
                    key={trend}
                    type="button"
                    onClick={() => onSearchChange(trend)}
                    className="hover:text-white underline cursor-pointer hover:no-underline transition-colors"
                  >
                    {trend}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Trust Badges */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10 max-w-xl">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="p-2.5 bg-blue-500/10 border border-blue-400/20 rounded-xl text-blue-400">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">500+</div>
                  <div className="text-xs text-slate-400">Partner Colleges</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="p-2.5 bg-blue-500/10 border border-blue-400/20 rounded-xl text-blue-400">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">10K+</div>
                  <div className="text-xs text-slate-400">Counseled Students</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <div className="p-2.5 bg-blue-500/10 border border-blue-400/20 rounded-xl text-blue-400">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white">100%</div>
                  <div className="text-xs text-slate-400">Secure Admissions</div>
                </div>
              </div>
            </div>

          </div>

          {/* Side floating decorative feature */}
          <div className="hidden lg:col-span-4 lg:flex justify-end">
            <div className="relative max-w-sm bg-white/5 border border-white/10 backdrop-blur-lg p-6 rounded-3xl shadow-3xl text-left space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-400 bg-teal-400/10 px-2.5 py-1 rounded-full">Live Updates</span>
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
                </span>
              </div>
              <p className="text-sm text-slate-200 italic font-medium leading-relaxed">
                "Admission window for B.Tech & MBA is closing. Secure your seat via SEAT LOCK before quotas fill!"
              </p>
              <div className="h-[1px] bg-white/10" />
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Choice filling strategy finalized</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Super-specialty medical seats active</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
