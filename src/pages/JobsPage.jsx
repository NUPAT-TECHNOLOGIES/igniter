import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Search, MapPin, DollarSign, Calendar } from 'lucide-react';

export default function JobsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-150 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-medium mb-6">
          <Briefcase className="w-4 h-4" />
          <span>Job Board</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Opportunities at Leading Tech Companies
        </h1>
        <p className="text-lg text-slate-600">
          Find your next full-time, contract, or remote role. Connect directly with hiring managers.
        </p>
      </motion.div>

      {/* Jobs list */}
      <div className="space-y-6">
        {[
          { title: 'Senior Backend Engineer', company: 'Flutterwave', loc: 'Remote', type: 'Full-time', date: 'New' },
          { title: 'ML Engineer', company: 'Intron Health', loc: 'Lagos, Nigeria', type: 'Full-time', date: '2 days ago' },
          { title: 'Product Designer', company: 'Moniepoint', loc: 'Lagos, Nigeria', type: 'Full-time', date: '3 days ago' }
        ].map((job, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg">
                {job.company.substring(0, 1)}
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-1">{job.title}</h3>
                <p className="text-sm text-indigo-600 font-semibold mb-2">{job.company}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {job.loc}</span>
                  <span>•</span>
                  <span>{job.type}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 sm:self-center">
              <span className="text-xs text-slate-400 font-medium">{job.date}</span>
              <button className="px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-white text-sm font-semibold rounded-xl transition-colors">
                Apply Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
