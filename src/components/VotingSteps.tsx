import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, UserPlus, FileText, Vote } from 'lucide-react';
import Tooltip from './Tooltip';

const steps = [
  {
    title: 'Register to Vote',
    description: (
      <>
        Check your <Tooltip content="Eligibility generally requires being a US citizen, a resident of your state, and 18 years old by Election Day.">eligibility</Tooltip> and complete your registration before the deadline.
      </>
    ),
    icon: UserPlus,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Plan Your Vote',
    description: (
      <>
        Research candidates, find your polling place, or request a <Tooltip content="A mail-in ballot (or absentee ballot) allows you to vote by mail instead of going to a polling place.">mail-in ballot</Tooltip>.
      </>
    ),
    icon: FileText,
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    title: 'Cast Your Ballot',
    description: (
      <>
        Head to the <Tooltip content="Polling places are specific assigned locations where you go to cast your vote in person.">polls</Tooltip> on election day or drop off your mail-in ballot.
      </>
    ),
    icon: Vote,
    color: 'bg-emerald-100 text-emerald-600',
  },
];

export default function VotingSteps() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {steps.map((step, index) => (
        <motion.div
          key={step.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm card-hover relative flex flex-col"
        >
          <div className="flex items-start space-x-4 mb-4">
            <div className="w-8 h-8 rounded-full border-2 border-brand-blue flex-shrink-0 flex items-center justify-center text-brand-blue text-xs font-bold bg-white">
              <step.icon size={14} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
              <p className="text-xs text-brand-blue font-semibold uppercase mt-1">Step {index + 1}</p>
            </div>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
