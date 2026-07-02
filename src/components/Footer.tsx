import React from 'react';
import { Phone, Mail, MapPin, GraduationCap, Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0f172a] text-slate-300 pt-16 pb-8 border-t border-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-left pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onNavClick('home')}>
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white">
                SEAT<span className="text-blue-500">LOCK</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              SEAT LOCK is a premier, ISO-certified admissions advisory and education consultancy. We bridge the gap between career ambitions and elite educational institutions.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              <a href="#" className="p-2 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-blue-400 hover:text-white rounded-lg transition-all duration-300">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-blue-700 hover:text-white rounded-lg transition-all duration-300">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-pink-600 hover:text-white rounded-lg transition-all duration-300">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'Colleges', 'Courses'].map((section) => (
                <li key={section}>
                  <button
                    onClick={() => onNavClick(section.toLowerCase())}
                    className="hover:text-blue-400 transition-colors cursor-pointer flex items-center gap-1 group"
                  >
                    <span>{section} Overview</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-1 group">
                  <span>Privacy Statement</span>
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-1 group">
                  <span>Terms of Advisory</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Featured Categories */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Admissions</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><span className="hover:text-white transition-colors">B.Tech Direct Admission</span></li>
              <li><span className="hover:text-white transition-colors">MBA Placement Quotas</span></li>
              <li><span className="hover:text-white transition-colors">MBBS State Category Guidance</span></li>
              <li><span className="hover:text-white transition-colors">MCA IT Career Counseling</span></li>
              <li><span className="hover:text-white transition-colors">NRI/Management Quota Booking</span></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Get In Touch</h4>
            <div className="space-y-3.5 text-sm">
              <a 
                href="tel:7317240705" 
                className="flex items-center gap-3 bg-blue-950 hover:bg-blue-900 border border-blue-500/20 p-3 rounded-xl transition-all text-white font-bold group"
                id="footer-call-action"
              >
                <Phone className="h-5 w-5 text-blue-500 animate-pulse group-hover:animate-none" />
                <span>Call Us: 7317240705</span>
              </a>
              <div className="flex items-start gap-3 text-slate-400">
                <Mail className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span className="break-all">admissions@seatlock.org</span>
              </div>
              <div className="flex items-start gap-3 text-slate-400">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span>Corp Office: Sector-62, Noida, Delhi NCR, India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <p>© {currentYear} SEAT LOCK Consultancy. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Authorized Admission Partner for 500+ Indian Colleges</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
