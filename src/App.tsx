/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Vote, 
  MapPin, 
  Info, 
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Search,
  Menu,
  X
} from 'lucide-react';
import VotingSteps from './components/VotingSteps';
import ElectionTimeline from './components/ElectionTimeline';
import ChatAssistant from './components/ChatAssistant';
import Tooltip from './components/Tooltip';
import LiveResults from './components/LiveResults';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navigation */}
      <nav className="bg-slate-900 text-white sticky top-0 z-50 border-b-4 border-brand-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <div className="bg-brand-blue w-10 h-10 flex items-center justify-center rounded-sm text-white">
                <Vote size={20} />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight uppercase">CivicGuide <span className="font-light opacity-60 italic">2026</span></h1>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
              <a href="#" className="border-b-2 border-brand-blue pb-1">PROCESS</a>
              <a href="#" className="opacity-60 hover:opacity-100 transition-opacity pb-1 border-b-2 border-transparent">DEADLINES</a>
              <a href="#" className="opacity-60 hover:opacity-100 transition-opacity pb-1 border-b-2 border-transparent">POLLING</a>
              <button className="bg-brand-blue text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-sm">
                Register
              </button>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white opacity-60">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative bg-slate-50 pt-16 pb-24 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-bold uppercase tracking-wider mb-6">
                <ShieldCheck size={14} />
                <span>Verified <Tooltip content="Not biased or affiliated with any specific political party.">Non-Partisan</Tooltip> Resource</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-serif text-slate-900 leading-tight mb-6 mt-4">
                Your Vote, <br />
                <span className="text-brand-blue">Your Voice.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                Empowering every citizen with the knowledge to navigate the election process. 
                Get clear timelines, step-by-step guides, and expert assistance.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-brand-blue text-white px-8 py-4 rounded font-bold uppercase tracking-widest text-xs hover:bg-blue-700 transition-all flex items-center gap-2 shadow-sm">
                  Get Started Guide
                  <ChevronRight size={16} />
                </button>
                <div className="flex -space-x-3 items-center ml-4">
                  {[1, 2, 3].map((i) => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/${i + 20}/64/64`} 
                      className="w-10 h-10 rounded-full border-2 border-white"
                      alt="User avatar"
                    />
                  ))}
                  <span className="ml-4 text-xs font-bold text-slate-400">Join 12k+ Voters</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[16/9] rounded-xl overflow-hidden shadow-sm border border-slate-200">
                <img 
                  src="https://picsum.photos/seed/civic/1200/800?grayscale" 
                  className="w-full h-full object-cover opacity-90"
                  alt="Civic participation"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-center justify-center">
                  <div className="p-8 text-center text-white">
                    <Vote size={48} className="mb-4 mx-auto" />
                    <p className="font-bold text-xl tracking-widest uppercase italic">BE THE CHANGE</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Live Election Results (Google Search Grounded) */}
        <LiveResults />

        {/* Voting Steps */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <span className="px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-widest rounded-full">Current Module</span>
            <h2 className="text-4xl font-serif text-slate-900 mt-4 leading-tight">The Path to the Ballot</h2>
          </div>
          <VotingSteps />
        </section>

        {/* Timeline & Assistant Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <ElectionTimeline />
          </div>
          <div className="lg:col-span-8 flex flex-col gap-8">
            <ChatAssistant />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm relative overflow-hidden group flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest flex items-center gap-2">
                  <MapPin size={16} className="text-indigo-600" aria-hidden="true" />
                  <Tooltip content="A specific location, often a school or community center, where you go to cast your vote.">Polling Place</Tooltip>
                </h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">Locate the nearest voting center and check operational hours for election day.</p>
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=voting+locations+near+me" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="Search for polling places on Google Maps" 
                    className="text-indigo-600 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 hover:text-indigo-700 transition-colors focus:ring-2 focus:ring-indigo-200 rounded outline-none"
                  >
                    Google Maps <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm relative overflow-hidden group flex flex-col">
                <h3 className="text-sm font-bold text-slate-900 mb-2 uppercase tracking-widest flex items-center gap-2">
                  <Search size={16} className="text-emerald-600" aria-hidden="true" />
                  Candidates
                </h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">Review non-partisan candidate profiles and <Tooltip content="Proposed legislation or local issues that voters are asked to approve or reject directly on the ballot.">ballot measures</Tooltip> in your local area.</p>
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <a 
                    href="https://www.google.com/search?q=my+local+election+candidates+and+ballot+measures" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="Search for local candidates on Google Search" 
                    className="text-emerald-600 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 hover:text-emerald-700 transition-colors focus:ring-2 focus:ring-emerald-200 rounded outline-none"
                  >
                    Google Search <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Resources Footer Section */}
        <section className="mt-24 border-t-4 border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 bg-white p-8">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-blue flex items-center justify-center rounded-sm text-white">
                  <Vote size={18} />
                </div>
                <span className="text-xl font-semibold uppercase tracking-tight">CivicGuide</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                A non-partisan community initiative dedicated to ensuring every citizen has the tools and information needed to participate in democracy.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-xs">Essential Tools</h4>
              <ul className="space-y-4">
                <li><a href="#" className="font-medium text-slate-600 hover:text-brand-blue transition-colors text-sm flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-300 rounded-full" /> Registration Status</a></li>
                <li><a href="#" className="font-medium text-slate-600 hover:text-brand-blue transition-colors text-sm flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-300 rounded-full" /> Voter ID Requirements</a></li>
                <li><a href="#" className="font-medium text-slate-600 hover:text-brand-blue transition-colors text-sm flex items-center gap-2"><div className="w-1.5 h-1.5 bg-slate-300 rounded-full" /> Mail-in Ballot Tracker</a></li>
              </ul>
            </div>
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-4 uppercase tracking-widest text-xs">Stay Informed</h4>
              <p className="text-slate-500 text-xs mb-4">Receive critical alerts about deadlines and election updates in your area.</p>
              <div className="flex gap-2">
                <input className="bg-white border border-slate-200 px-3 py-2 rounded text-xs flex-1 outline-none focus:ring-2 focus:ring-brand-blue" placeholder="Email Address" />
                <button className="bg-brand-blue text-white px-4 py-2 rounded text-xs font-bold uppercase tracking-widest hover:bg-blue-700 transition-colors">Join</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Status Bar */}
      <footer className="h-12 bg-slate-100 border-t border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-[10px] font-bold text-slate-600 uppercase">Official Data Sync Active</span>
          </div>
          <span className="text-slate-300">|</span>
          <span className="text-[10px] font-medium text-slate-500">Source: Local Elections Data</span>
        </div>
        <div className="text-[10px] font-bold text-slate-400 uppercase hidden sm:block">
          © 2026 CivicGuide — Educational Purposes Only
        </div>
      </footer>
    </div>
  );
}
