import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is SEAT LOCK and how does it work?",
    answer: "SEAT LOCK is India's leading admission facilitation system and educational consultancy. We partner with top-tier universities to help students lock their seats securely under official guidelines. From pre-assessment eligibility checks, branch selector counseling to secure document verification, we handle the end-to-end college intake ecosystem."
  },
  {
    question: "Are your counseling sessions completely free?",
    answer: "Yes, our preliminary and expert counseling sessions are 100% free of charge. We are verified admissions outreach partners with several premier educational groups, which enables us to offer professional career support and seat reservations with absolute transparency."
  },
  {
    question: "What documents do I need to prepare for seat booking?",
    answer: "For standard seat booking/reservations, we recommend keeping your 10th & 12th marksheets, category certificate (if applicable), and entrance exam scorecards (JEE, NEET, CAT, etc.) ready. Our admission advisers will verify them and submit them to university registrars."
  },
  {
    question: "What is the timeline for the callbacks after applying?",
    answer: "We offer some of the fastest response times in India. Once you submit our secure counseling form, a certified educational specialist from SEAT LOCK is assigned to your query and will call you back within 15 minutes during standard operational hours (9 AM to 9 PM)."
  },
  {
    question: "Is my personal data secure with SEAT LOCK?",
    answer: "Absolutely. We adhere to the highest standard of candidate privacy. Your personal details, contact number, and academic record are kept 100% confidential and are only shared with your selected target universities during the official seat lock process."
  }
];

export default function AdmissionsFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm text-left space-y-6" id="faq">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0 border border-slate-200/50">
          <HelpCircle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Admissions & Seat Lock FAQ</h3>
          <p className="text-xs text-slate-500 font-light mt-0.5">Quick answers to clear all your doubts regarding counseling, eligibility, and booking policies.</p>
        </div>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx} 
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isOpen 
                  ? 'border-blue-200 bg-blue-50/10 shadow-sm' 
                  : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/30'
              }`}
            >
              <button
                onClick={() => toggleItem(idx)}
                className="w-full flex justify-between items-center py-4 px-5 text-left text-sm font-bold text-slate-800 cursor-pointer select-none"
              >
                <span className={isOpen ? 'text-blue-950 font-extrabold' : 'text-slate-800'}>
                  {item.question}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-blue-600 shrink-0 ml-2" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400 shrink-0 ml-2" />
                )}
              </button>
              
              {isOpen && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 font-light leading-relaxed border-t border-slate-100/50 pt-2 bg-white/50">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
