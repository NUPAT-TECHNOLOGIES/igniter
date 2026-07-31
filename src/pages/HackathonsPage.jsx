import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, Users, DollarSign } from 'lucide-react';

export default function HackathonsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-150 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-medium mb-6">
          <Award className="w-4 h-4" />
          <span>Hackathons & Challenges</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Test Your Skills, Win Prizes
        </h1>
        <p className="text-lg text-slate-600">
          Collaborate with other builders to design, build, and pitch solutions to real-world problems.
        </p>
      </motion.div>

      {/* Hackathons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { title: 'Flutterwave API Challenge', prize: '₦5,000,000 Prize Pool', date: '18 Days Left', participants: 2145, bg: 'bg-gradient-to-r from-blue-600 to-indigo-700' },
          { title: 'AI for Healthcare Challenge', prize: '$10,000 Prize Pool', date: '12 Days Left', participants: 1682, bg: 'bg-gradient-to-r from-purple-600 to-indigo-700' }
        ].map((hack, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className={`p-8 text-white ${hack.bg}`}>
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm inline-block mb-4">
                Featured Hackathon
              </span>
              <h3 className="font-bold text-2xl mb-2">{hack.title}</h3>
              <p className="text-indigo-100 font-semibold">{hack.prize}</p>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-slate-400" /> {hack.date}</span>
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-slate-400" /> {hack.participants} Registered</span>
              </div>
              <button className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-sm transition-colors text-center">
                Register Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
