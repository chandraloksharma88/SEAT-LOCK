import React, { useState } from 'react';
import { Phone, Menu, X, GraduationCap } from 'lucide-react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavClick, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Colleges', id: 'colleges' },
    { label: 'Courses', id: 'courses' },
    { label: 'Contact', id: 'contact' }
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => handleItemClick('home')}
            id="header-logo"
          >
            <div className="bg-blue-700 text-white p-2 rounded flex items-center justify-center shadow-sm group-hover:bg-blue-800 transition-all duration-300">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-tight text-blue-900 group-hover:text-blue-700 transition-colors duration-300">
                SEAT<span className="text-blue-600">LOCK</span>
              </span>
              <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold -mt-1">Admission Partner</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`text-sm font-semibold transition-all duration-200 cursor-pointer relative py-2 ${
                  activeSection === item.id 
                    ? 'text-blue-900 border-b-2 border-blue-600' 
                    : 'text-slate-600 hover:text-blue-600'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Call Now Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:7317240705"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold text-sm hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all duration-300 flex items-center gap-2 group hover:-translate-y-0.5"
              id="header-call-button"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span>Call Now: 7317240705</span>
            </a>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-slate-50 transition-colors"
              aria-expanded="false"
              id="mobile-menu-toggle"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl transition-all duration-300">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`w-full text-left block px-4 py-3 rounded-xl text-[16px] font-bold transition-colors ${
                  activeSection === item.id 
                    ? 'text-white bg-blue-600 shadow-md' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                }`}
                id={`mobile-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-slate-100">
              <a
                href="tel:7317240705"
                className="flex items-center justify-center gap-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg"
                id="mobile-call-button"
              >
                <Phone className="h-5 w-5" />
                <span>Call Now: 7317240705</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
