import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Newspaper, HelpingHand, ShieldQuestion } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-150 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-medium mb-6">
          <BookOpen className="w-4 h-4" />
          <span>Knowledge & Growth</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Resources for Your Career Journey
        </h1>
        <p className="text-lg text-slate-600">
          Find career guides, interview prep checklists, mentoring opportunities, and helpful workspace assets.
        </p>
      </motion.div>

      {/* Grid of categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { icon: <Newspaper className="w-6 h-6 text-blue-600" />, title: 'Career Blog', desc: 'Articles about tech salaries, career growth stories, and engineering guides.' },
          { icon: <HelpingHand className="w-6 h-6 text-emerald-600" />, title: 'Mentorship Circles', desc: 'Find experienced mentors in your field or apply to become a mentor yourself.' },
          { icon: <ShieldQuestion className="w-6 h-6 text-amber-600" />, title: 'Guides & Support', desc: 'Detailed onboarding manuals, coding challenge prep, and profile optimization.' }
        ].map((res, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4">
            <span className="p-3 bg-slate-50 rounded-xl">{res.icon}</span>
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">{res.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{res.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
