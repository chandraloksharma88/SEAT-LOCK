import React, { useState, useEffect } from 'react';
import { Calendar, Clock, AlertCircle, ArrowRight } from 'lucide-react';

interface Exam {
  id: string;
  name: string;
  fullName: string;
  date: string; // YYYY-MM-DD
  info: string;
}

const EXAMS: Exam[] = [
  {
    id: 'jee',
    name: 'JEE Main 2027',
    fullName: 'Joint Entrance Examination',
    date: '2027-04-15T09:00:00+05:30',
    info: 'India\'s premier engineering entrance exam for IITs, NITs, and IIITs.'
  },
  {
    id: 'neet',
    name: 'NEET UG 2027',
    fullName: 'National Eligibility cum Entrance Test',
    date: '2027-05-02T14:00:00+05:30',
    info: 'Unified national level medical entrance exam for MBBS and BDS admissions.'
  },
  {
    id: 'cat',
    name: 'CAT 2026',
    fullName: 'Common Admission Test',
    date: '2026-11-29T08:30:00+05:30',
    info: 'Premier gateway exam for top MBA institutions and IIMs across India.'
  },
  {
    id: 'clat',
    name: 'CLAT 2027',
    fullName: 'Common Law Admission Test',
    date: '2026-12-06T14:00:00+05:30',
    info: 'National level admission exam for National Law Universities.'
  }
];

interface EntranceExamTimerProps {
  onSelectExamCourse: (courseName: string) => void;
}

export default function EntranceExamTimer({ onSelectExamCourse }: EntranceExamTimerProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>('jee');
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  const activeExam = EXAMS.find(e => e.id === selectedExamId) || EXAMS[0];

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(activeExam.date) - +new Date();
      
      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isExpired: true
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isExpired: false
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [selectedExamId, activeExam]);

  const handleApplyClick = () => {
    let courseName = '';
    if (activeExam.id === 'jee') courseName = 'B.Tech';
    else if (activeExam.id === 'neet') courseName = 'MBBS';
    else if (activeExam.id === 'cat') courseName = 'MBA';
    else if (activeExam.id === 'clat') courseName = 'Law';
    onSelectExamCourse(courseName);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4" id="entrance-exam-countdown">
      <div className="flex items-center gap-2">
        <Calendar className="h-5 w-5 text-blue-600 shrink-0" />
        <h4 className="font-bold text-slate-900 text-sm sm:text-base">Entrance Exam Tracker</h4>
      </div>
      
      {/* Selector Tabs */}
      <div className="flex border-b border-slate-100 pb-1 gap-1">
        {EXAMS.map((exam) => (
          <button
            key={exam.id}
            onClick={() => setSelectedExamId(exam.id)}
            className={`flex-1 text-[11px] font-bold py-1.5 px-1 rounded transition-all cursor-pointer ${
              selectedExamId === exam.id 
                ? 'bg-blue-50 text-blue-700 font-extrabold' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
          >
            {exam.id.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Countdown Card */}
      <div className="space-y-3 pt-1">
        <div>
          <h5 className="font-extrabold text-slate-800 text-sm">{activeExam.name}</h5>
          <p className="text-[10px] text-slate-400 font-medium tracking-tight mt-0.5">{activeExam.fullName}</p>
        </div>

        {timeLeft.isExpired ? (
          <div className="bg-amber-50 border border-amber-100 text-amber-800 p-3 rounded-lg text-xs flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
            <span>The date for this examination has passed or registration is closed. Get counseling for other options!</span>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-center">
              <span className="block font-mono text-xl font-black text-blue-700 leading-tight">{timeLeft.days}</span>
              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Days</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-center">
              <span className="block font-mono text-xl font-black text-blue-700 leading-tight">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Hrs</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-center">
              <span className="block font-mono text-xl font-black text-blue-700 leading-tight">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Mins</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-center">
              <span className="block font-mono text-xl font-black text-rose-600 leading-tight">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Secs</span>
            </div>
          </div>
        )}

        <p className="text-xs text-slate-500 font-light leading-relaxed">
          {activeExam.info}
        </p>

        <button
          onClick={handleApplyClick}
          className="w-full flex items-center justify-center gap-1 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 text-slate-600 font-bold py-2.5 px-4 rounded-lg text-xs transition-all border border-slate-200 cursor-pointer"
        >
          <span>Request Prep Guidance</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
