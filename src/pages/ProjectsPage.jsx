import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Search, ThumbsUp, Eye, Code2 } from 'lucide-react';

export default function ProjectsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-150 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-medium mb-6">
          <LayoutGrid className="w-4 h-4" />
          <span>Showcase Platform</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Innovations Built by African Creators
        </h1>
        <p className="text-lg text-slate-600">
          Browse through live products, open-source repositories, and innovative tech creations designed by African builders.
        </p>
      </motion.div>

      {/* Grid of projects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="h-48 bg-slate-100 flex items-center justify-center border-b border-slate-50 relative">
              <Code2 className="w-12 h-12 text-indigo-300" />
              <span className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-md">
                FinTech
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Project Workspace {i}</h3>
              <p className="text-slate-600 text-sm mb-6 line-clamp-2">
                A state-of-the-art decentralized platform offering seamless financial transaction monitoring.
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50 text-xs text-slate-500">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-slate-800">React + Node.js</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-0.5"><Eye className="w-3.5 h-3.5" /> 245</span>
                  <span className="flex items-center gap-0.5"><ThumbsUp className="w-3.5 h-3.5" /> 84</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
