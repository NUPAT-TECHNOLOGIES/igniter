import React from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, Users, Star, Award, Shield } from 'lucide-react';

export default function ExplorePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-150 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-medium mb-6">
          <Compass className="w-4 h-4" />
          <span>Explore Igniter Talent</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Discover Africa's Leading Tech Talent
        </h1>
        <p className="text-lg text-slate-600">
          Find and connect with top-tier developers, designers, product managers, and builders across the continent.
        </p>
      </motion.div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-12">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search builders by skills, role, name or company..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-900"
            />
          </div>
          <div className="flex gap-3">
            <select className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>All Roles</option>
              <option>Frontend Engineers</option>
              <option>Backend Engineers</option>
              <option>Data Scientists</option>
              <option>Product Designers</option>
            </select>
            <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-colors">
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Mock Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <img 
                  src={`https://images.unsplash.com/photo-${1500000000000 + i * 100000}?auto=format&fit=crop&w=150&q=80`}
                  alt="Builder" 
                  className="w-14 h-14 rounded-full object-cover border-2 border-indigo-50"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-slate-900">Builder Name {i}</h3>
                    <Shield className="w-4 h-4 fill-indigo-500 text-white" />
                  </div>
                  <p className="text-sm text-indigo-600 font-medium">Software Engineer</p>
                </div>
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full border border-emerald-100">
                Score 94
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {['React', 'Node.js', 'TypeScript', 'Tailwind'].map((skill) => (
                <span key={skill} className="bg-slate-50 text-slate-600 text-xs px-2.5 py-1 rounded-md font-medium border border-slate-100">
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> 5 Circles</span>
                <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5" /> 12 Projects</span>
              </div>
              <span className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> 4.9
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
