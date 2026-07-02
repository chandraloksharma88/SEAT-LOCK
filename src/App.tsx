import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import CollegeGrid from './components/CollegeGrid';
import CoursesGrid from './components/CoursesGrid';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CollegeDetailsModal from './components/CollegeDetailsModal';
import CounselingForm from './components/CounselingForm';
import EntranceExamTimer from './components/EntranceExamTimer';
import AdmissionsFAQ from './components/AdmissionsFAQ';
import AICounselorChat from './components/AICounselorChat';

import { COLLEGES, COURSES, TESTIMONIALS } from './data';
import { College, CounselingLead } from './types';
import { ShieldCheck, Phone, CheckCircle, Database, Trash2, Calendar, BookOpen, Clock, HeartHandshake, Download } from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [selectedCollegeNameForForm, setSelectedCollegeNameForForm] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [leads, setLeads] = useState<CounselingLead[]>([]);
  const [showAdminHub, setShowAdminHub] = useState(false);

  // Load leads from localStorage on mount
  useEffect(() => {
    const savedLeads = localStorage.getItem('seat_lock_leads');
    if (savedLeads) {
      try {
        setLeads(JSON.parse(savedLeads));
      } catch (e) {
        console.error('Error parsing saved leads:', e);
      }
    }
  }, []);

  // Sync leads to localStorage when changed
  const saveLeads = (updatedLeads: CounselingLead[]) => {
    setLeads(updatedLeads);
    localStorage.setItem('seat_lock_leads', JSON.stringify(updatedLeads));
  };

  // Scroll to section helper
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filter colleges based on search query
  const filteredColleges = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return COLLEGES;
    return COLLEGES.filter(
      (college) =>
        college.name.toLowerCase().includes(query) ||
        college.location.toLowerCase().includes(query) ||
        college.type.toLowerCase().includes(query) ||
        college.coursesOffered.some((course) => course.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  // Handle applied colleges (triggers sidebar pre-fill and smooth scroll)
  const handleApplyCollege = (collegeName: string) => {
    setSelectedCollegeNameForForm(collegeName);
    
    // Smooth scroll to the counseling form sidebar
    const formElement = document.getElementById('counseling-sidebar-card');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Handle selected course (fills course field and scrolls to form)
  const handleSelectCourse = (courseName: string) => {
    // We can pre-fill target course or simply scroll them to the form
    const formDropdown = document.getElementById('counseling-course-dropdown') as HTMLSelectElement;
    if (formDropdown) {
      // Find option with match
      for (let i = 0; i < formDropdown.options.length; i++) {
        if (formDropdown.options[i].value.toLowerCase().includes(courseName.toLowerCase())) {
          formDropdown.selectedIndex = i;
          // Trigger synthetic change event if needed
          formDropdown.dispatchEvent(new Event('change', { bubbles: true }));
          break;
        }
      }
    }

    const formElement = document.getElementById('counseling-sidebar-card');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Handle newly submitted lead
  const handleNewLeadSubmit = (leadData: { name: string; phone: string; course: string; preferredCollege: string }) => {
    const newLead: CounselingLead = {
      id: `lead-${Date.now()}`,
      name: leadData.name,
      phone: leadData.phone,
      course: leadData.course,
      preferredCollege: leadData.preferredCollege,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      status: 'new'
    };

    const updatedLeads = [newLead, ...leads];
    saveLeads(updatedLeads);
  };

  // Delete lead handler (for local admin review)
  const handleDeleteLead = (id: string) => {
    const updatedLeads = leads.filter((lead) => lead.id !== id);
    saveLeads(updatedLeads);
  };

  // Clear all leads handler
  const handleClearAllLeads = () => {
    if (window.confirm('Are you sure you want to clear all counseling leads from local storage?')) {
      saveLeads([]);
    }
  };

  // Export leads to CSV
  const handleExportToCSV = () => {
    if (leads.length === 0) return;
    
    const headers = ['ID', 'Student Name', 'Phone Number', 'Course', 'Preferred College', 'Submission Date', 'Status'];
    const rows = leads.map(lead => [
      lead.id,
      `"${lead.name.replace(/"/g, '""')}"`,
      `"+91${lead.phone}"`,
      `"${lead.course.replace(/"/g, '""')}"`,
      `"${(lead.preferredCollege || '').replace(/"/g, '""')}"`,
      `"${lead.timestamp}"`,
      lead.status
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `seat_lock_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Detect active section on scroll to highlight header link
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'colleges', 'courses', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Header */}
      <Header onNavClick={handleNavClick} activeSection={activeSection} />

      {/* Hero Section */}
      <Hero 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery} 
        onSearchSubmit={() => handleNavClick('colleges')}
      />

      {/* Main Two-Column Layout */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow space-y-10">
        
        {/* Professional Trust Badges Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3 justify-center md:justify-start px-2">
            <div className="p-2.5 bg-blue-50 text-blue-700 rounded-lg border border-slate-200/50 shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h5 className="font-extrabold text-slate-800 text-xs sm:text-sm">Verified Partner</h5>
              <p className="text-[10px] text-slate-400 font-medium">Official College Outreach</p>
            </div>
          </div>
          <div className="flex items-center gap-3 justify-center md:justify-start px-2 border-l border-slate-100">
            <div className="p-2.5 bg-teal-50 text-teal-700 rounded-lg border border-slate-200/50 shrink-0">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h5 className="font-extrabold text-slate-800 text-xs sm:text-sm">Seat Lock Guarantee</h5>
              <p className="text-[10px] text-slate-400 font-medium">Under intake regulation</p>
            </div>
          </div>
          <div className="flex items-center gap-3 justify-center md:justify-start px-2 border-l border-slate-100">
            <div className="p-2.5 bg-indigo-50 text-indigo-700 rounded-lg border border-slate-200/50 shrink-0">
              <Database className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h5 className="font-extrabold text-slate-800 text-xs sm:text-sm">Secure Records</h5>
              <p className="text-[10px] text-slate-400 font-medium">100% GDPR compliant</p>
            </div>
          </div>
          <div className="flex items-center gap-3 justify-center md:justify-start px-2 border-l border-slate-100">
            <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-lg border border-slate-200/50 shrink-0">
              <Clock className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h5 className="font-extrabold text-slate-800 text-xs sm:text-sm">15-Min Turnaround</h5>
              <p className="text-[10px] text-slate-400 font-medium">Fastest counselor callback</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Content (Left Column) - 8 span */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* About us / Home section */}
            <AboutUs />

            {/* Colleges Grid section */}
            <CollegeGrid 
              colleges={filteredColleges} 
              onViewDetails={setSelectedCollege} 
              onApplyCollege={handleApplyCollege}
            />

            {/* Courses Showcase Section */}
            <CoursesGrid 
              courses={COURSES} 
              onSelectCourse={handleSelectCourse} 
            />

            {/* Testimonials Showcase */}
            <Testimonials testimonials={TESTIMONIALS} />

            {/* Admissions & Seat Lock FAQ */}
            <AdmissionsFAQ />

            {/* Interactive Leads Table (Directly helpful for clients testing the consultancy CRM!) */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm text-left space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                    <Database className="h-6 w-6 text-blue-600 shrink-0" />
                    <span>Seat Lock Leads Dashboard</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-light mt-1">
                    This is an exclusive local panel to let you review submitted student leads in real time. (Stored securely in local cache).
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {leads.length > 0 && showAdminHub && (
                    <button
                      onClick={handleExportToCSV}
                      className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold px-4 py-2 rounded-lg text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-1.5 border border-emerald-200/40"
                      title="Export Leads to CSV"
                    >
                      <Download className="h-4 w-4" />
                      <span>Export CSV</span>
                    </button>
                  )}
                  <button
                    onClick={() => setShowAdminHub(!showAdminHub)}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-4 py-2 rounded-lg text-xs sm:text-sm transition-all cursor-pointer"
                    id="admin-hub-toggle"
                  >
                    {showAdminHub ? 'Hide Leads Table' : `Show Leads (${leads.length})`}
                  </button>
                </div>
              </div>

              {showAdminHub && (
                <div className="space-y-4 pt-2">
                  {leads.length === 0 ? (
                    <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                      <p className="text-slate-500 text-sm">No leads submitted yet. Fill out the "Free Admission Counseling" form on the right to test it!</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Leads table */}
                      <div className="overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-[11px] border-b border-slate-200">
                            <tr>
                              <th className="py-3 px-4">Student Details</th>
                              <th className="py-3 px-4">Course Of Interest</th>
                              <th className="py-3 px-4">College Preference</th>
                              <th className="py-3 px-4 text-center">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {leads.map((lead) => (
                              <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="py-3 px-4">
                                  <div className="font-bold text-slate-900 text-sm">{lead.name}</div>
                                  <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5 font-mono">
                                    <span>+91 {lead.phone}</span>
                                    <span>•</span>
                                    <span>{lead.timestamp}</span>
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  <span className="bg-blue-50 text-blue-700 font-bold text-xs px-2.5 py-1 rounded-md">
                                    {lead.course}
                                  </span>
                                </td>
                                <td className="py-3 px-4">
                                  <span className="text-slate-700 font-medium text-xs sm:text-sm">
                                    {lead.preferredCollege || 'No preference (Direct Advice)'}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-center">
                                  <button
                                    onClick={() => handleDeleteLead(lead.id)}
                                    className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                                    title="Delete Lead Record"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      
                      <div className="flex justify-end">
                        <button
                          onClick={handleClearAllLeads}
                          className="text-rose-600 hover:text-rose-700 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span>Clear All Leads</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>

          </div>

          {/* Sticky Counseling Form (Right Column) - 4 span */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              
              {/* Entrance Exam Countdown Timer */}
              <EntranceExamTimer onSelectExamCourse={handleSelectCourse} />

              {/* Counseling Form */}
              <CounselingForm 
                onSubmitLead={handleNewLeadSubmit} 
                selectedCollegeName={selectedCollegeNameForForm} 
              />

              {/* Dynamic Call Now Help card */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white p-6 rounded-2xl text-left space-y-4 shadow-xl shadow-blue-500/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/15 rounded-lg">
                    <HeartHandshake className="h-6 w-6 text-teal-300" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base leading-tight">Need Urgent Help?</h4>
                    <p className="text-[11px] text-blue-200">Speak directly with an Advisor</p>
                  </div>
                </div>
                <p className="text-xs text-blue-50 font-light leading-relaxed">
                  Call us right now to clarify your queries regarding cutoffs, seat reservation lists, and college admission procedures.
                </p>
                <a
                  href="tel:7317240705"
                  className="flex items-center justify-center gap-2 bg-white text-blue-700 font-extrabold py-3 px-6 rounded-lg hover:bg-slate-50 transition-all text-sm shadow-md"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call 7317240705</span>
                </a>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Detailed Modal view */}
      <CollegeDetailsModal 
        college={selectedCollege} 
        onClose={() => setSelectedCollege(null)} 
        onApply={handleApplyCollege}
      />

      {/* Floating AI Admissions Assistant */}
      <AICounselorChat />

      {/* Footer */}
      <Footer onNavClick={handleNavClick} />

    </div>
  );
}
