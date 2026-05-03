import React from 'react';
import { motion } from 'motion/react';
import { Calendar } from 'lucide-react';
import Tooltip from './Tooltip';

const dates = [
  { date: 'Oct 15', event: 'Voter Registration Deadline', status: 'Upcoming', tooltip: 'The last day you can officially register to vote in the upcoming election.' },
  { date: 'Oct 25', event: 'Mail-in Ballot Request Deadline', status: 'Upcoming', tooltip: 'The final date to request an absentee ballot. Must be postmarked by 5:00 PM.' },
  { date: 'Nov 04', event: 'Early Voting Ends', status: 'Upcoming', tooltip: 'Early voting allows registered voters to cast their ballot in person before Election Day.' },
  { date: 'Nov 06', event: 'Election Day', status: 'Goal', highlight: true, tooltip: 'The official day the election takes place. Bring your required ID.' },
];

export default function ElectionTimeline() {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm h-full flex flex-col">
      <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
        <Calendar size={14} /> Critical Deadlines
      </h2>
      <div className="relative">
        <div className="absolute left-[11px] top-2 bottom-0 w-0.5 bg-slate-100" />
        <div className="space-y-8">
          {dates.map((item, index) => (
            <motion.div
              key={item.event}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-start space-x-6"
              role="listitem"
            >
              <div className={`w-6 h-6 rounded-full border-4 border-white shadow-sm z-10 flex-shrink-0 mt-0.5 ${item.highlight ? 'bg-brand-blue' : 'bg-slate-200'}`} aria-hidden="true" />
              <div>
                <p className={`text-xs font-bold uppercase mb-1 ${item.highlight ? 'text-brand-blue' : 'text-slate-400'}`}>
                  {item.date}
                </p>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">
                  <Tooltip content={item.tooltip}>{item.event}</Tooltip>
                </h4>
                <p className="text-xs text-slate-500 mt-1 mb-2">{item.status}</p>
                
                {/* Google Services Integration: Calendar */}
                <a 
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(item.event)}&details=${encodeURIComponent("CivicGuide Reminder: " + item.event)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-brand-blue uppercase hover:underline"
                  aria-label={`Add ${item.event} to Google Calendar`}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>
                  Add to Google Calendar
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
