import React from 'react';
import { motion } from 'framer-motion';
import { Users2, Compass, ArrowRight, Sparkles } from 'lucide-react';

export default function BuilderCirclesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-150 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-medium mb-6">
          <Users2 className="w-4 h-4" />
          <span>Builder Circles</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Learn, Share and Build in Peer Circles
        </h1>
        <p className="text-lg text-slate-600">
          Join small, focused cohort-based groups. Collaborate on projects, review each other's code, and grow together.
        </p>
      </motion.div>

      {/* Circles grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { name: 'AI & Machine Learning Circle', desc: 'Focusing on building neural network architectures and dataset engineering.', members: 42, activity: 'Active daily' },
          { name: 'Full-Stack Developers Circle', desc: 'React, Node, Postgres, and deploying serverless applications with AWS.', members: 68, activity: 'Meeting tomorrow' }
        ].map((circle, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Sparkles className="w-5 h-5" />
                </span>
                <h3 className="font-bold text-slate-900 text-xl">{circle.name}</h3>
              </div>
              <p className="text-slate-600 mb-6">{circle.desc}</p>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-slate-50 text-sm">
              <span className="text-slate-500 font-medium">{circle.members} active builders • {circle.activity}</span>
              <button className="flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">
                Join Circle <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
