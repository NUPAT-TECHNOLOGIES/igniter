import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Search, ArrowUpRight } from 'lucide-react';

export default function CompaniesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-150 px-4 py-1.5 rounded-full text-indigo-600 text-sm font-medium mb-6">
          <Building2 className="w-4 h-4" />
          <span>Partner Network</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Top Tech Companies Hiring in Africa
        </h1>
        <p className="text-lg text-slate-600">
          Learn about the engineering cultures, product missions, and active open roles at top employers.
        </p>
      </motion.div>

      {/* Companies grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Google', desc: 'Organizing the world\'s information and making it universally accessible.', industry: 'Big Tech' },
          { name: 'Flutterwave', desc: 'End-to-end payment solutions for merchants across Africa.', industry: 'FinTech' },
          { name: 'Moniepoint', desc: 'Providing banking, payment services, and business management tools.', industry: 'FinTech' }
        ].map((company, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="w-10 h-10 bg-slate-50 text-slate-700 font-bold border border-slate-100 rounded-lg flex items-center justify-center">
                  {company.name.charAt(0)}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-full text-slate-600">
                  {company.industry}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">{company.name}</h3>
              <p className="text-slate-600 text-sm mb-6">{company.desc}</p>
            </div>
            <button className="w-full py-2.5 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-150 hover:text-indigo-600 text-slate-700 font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 text-sm">
              View Profile <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
