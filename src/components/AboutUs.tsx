import React from 'react';
import { BookOpen, ShieldCheck, Headphones, Users, Award, CheckCircle } from 'lucide-react';
import { SERVICES } from '../data';

export default function AboutUs() {
  const steps = [
    {
      num: '01',
      title: 'Fill Counseling Form',
      desc: 'Submit your basic profile, contact details, and choice courses on our official secure portal.'
    },
    {
      num: '02',
      title: 'Expert Career Call',
      desc: 'Connect with a certified academic expert who validates your score, location preferences, and budget.'
    },
    {
      num: '03',
      title: 'Strategic Choice Filling',
      desc: 'Get customized college choice-filling lists optimized to maximize your probability of selection.'
    },
    {
      num: '04',
      title: 'Seat Allocation & Lock',
      desc: 'Secure your admission under expert guidance during subsequent seat allotment rounds.'
    }
  ];

  return (
    <section id="home" className="py-16 bg-slate-50 scroll-mt-20 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Core Value Prop Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="space-y-6">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full">
              Why SEAT LOCK?
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              India's Premier Portal for <span className="text-blue-600">Secure Admissions</span> & Career Counseling
            </h2>
            <p className="text-slate-500 text-base sm:text-lg font-light leading-relaxed">
              Navigating university admissions can be overwhelming, with hundreds of choices, varying cut-offs, and complex counselling procedures. At SEAT LOCK, we bring clarity, transparency, and expert guidance to help you lock in your seat at top-rated institutions.
            </p>

            {/* List of features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mt-1 shrink-0">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">ISO Certified advisory</h4>
                  <p className="text-xs text-slate-500 mt-0.5 font-light">100% legitimate, authentic, and verified career guidance.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mt-1 shrink-0">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Direct Quota Analysis</h4>
                  <p className="text-xs text-slate-500 mt-0.5 font-light">Assistance for merit-based, state, and management quotas.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mt-1 shrink-0">
                  <Headphones className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">1-on-1 Dedicated support</h4>
                  <p className="text-xs text-slate-500 mt-0.5 font-light">Direct phone access to your assigned counselor during counseling days.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mt-1 shrink-0">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">10,000+ Success Stories</h4>
                  <p className="text-xs text-slate-500 mt-0.5 font-light">Thousands of students successfully admitted in premier institutions.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Services visual list */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 gap-6">
            <h3 className="font-extrabold text-lg text-slate-900 border-b border-slate-200 pb-3">
              Comprehensive Admission Ecosystem
            </h3>
            <div className="space-y-5">
              {SERVICES.map((srv, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-extrabold text-sm border border-slate-200/50">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-extrabold text-sm text-slate-800">{srv.title}</h4>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">{srv.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Step-By-Step Admission Flow */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              How the Seat Allocation Process Works
            </h3>
            <p className="text-slate-500 text-sm font-light mt-2">
              Our streamlined advisory process ensures transparency, legality, and maximum selection chance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3 relative overflow-hidden group">
                <div className="absolute top-2 right-4 text-4xl font-extrabold text-blue-600/5 group-hover:text-blue-600/10 transition-colors select-none">
                  {st.num}
                </div>
                <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center text-xs font-bold text-blue-600 border border-slate-200/50">
                  {st.num}
                </div>
                <h4 className="font-bold text-sm text-slate-800 pt-1">{st.title}</h4>
                <p className="text-xs text-slate-500 font-light leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
