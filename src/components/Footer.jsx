import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { FaTwitter, FaLinkedinIn, FaGithub, FaYoutube } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 6-Column Grid Layout matching the reference image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 text-left pb-12 border-b border-slate-100">
          
          {/* Col 1: Logo, Bio & Social Icons */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-1.5 text-indigo-600">
              <Zap className="w-6 h-6 fill-indigo-600 text-indigo-600 shrink-0" />
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">Igniter</span>
            </Link>
            <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-[210px]">
              Africa's professional network for builders and innovators.
            </p>
            {/* Social Icons row */}
            <div className="flex items-center gap-3.5 text-slate-800 pt-2">
              <a href="#" className="hover:text-indigo-600 transition-colors" aria-label="Twitter"><FaTwitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-indigo-600 transition-colors" aria-label="LinkedIn"><FaLinkedinIn className="w-4 h-4" /></a>
              <a href="#" className="hover:text-indigo-600 transition-colors" aria-label="GitHub"><FaGithub className="w-4 h-4" /></a>
              <a href="#" className="hover:text-indigo-600 transition-colors" aria-label="YouTube"><FaYoutube className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Col 2: Platform */}
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 mb-3.5">Platform</h4>
            <ul className="space-y-2.5 text-xs font-medium text-slate-500">
              <li><Link to="/explore" className="hover:text-indigo-600 transition-colors">Explore Builders</Link></li>
              <li><Link to="/projects" className="hover:text-indigo-600 transition-colors">Projects</Link></li>
              <li><Link to="/builder-circles" className="hover:text-indigo-600 transition-colors">Builder Circles</Link></li>
              <li><Link to="/hackathons" className="hover:text-indigo-600 transition-colors">Hackathons</Link></li>
              <li><Link to="/jobs" className="hover:text-indigo-600 transition-colors">Jobs</Link></li>
            </ul>
          </div>

          {/* Col 3: For Companies */}
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 mb-3.5">For Companies</h4>
            <ul className="space-y-2.5 text-xs font-medium text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Post a Job</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Talent Search</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Hire Top Talent</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Col 4: Resources */}
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 mb-3.5">Resources</h4>
            <ul className="space-y-2.5 text-xs font-medium text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Mentorship</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Guides</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Help Center</a></li>
            </ul>
          </div>

          {/* Col 5: Company */}
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 mb-3.5">Company</h4>
            <ul className="space-y-2.5 text-xs font-medium text-slate-500">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Col 6: Stay in the loop */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900">Stay in the loop</h4>
            <p className="text-xs text-slate-500 font-medium leading-normal">
              Get the latest opportunities and updates in your inbox.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 font-medium outline-none transition-all"
              />
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-md transition-colors shrink-0 cursor-pointer">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright line */}
        <div className="pt-8 text-left">
          <p className="text-xs text-slate-400 font-medium">
            © 2026 Igniter. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
