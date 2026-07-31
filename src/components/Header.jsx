import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Menu, X, ChevronDown, Sparkles } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Explore', path: '/explore', hasDropdown: true },
    { name: 'Projects', path: '/projects' },
    { name: 'Builder Circles', path: '/builder-circles' },
    { name: 'Hackathons', path: '/hackathons' },
    { name: 'Jobs', path: '/jobs' },
    { name: 'Companies', path: '/companies' },
    { name: 'Resources', path: '/resources', hasDropdown: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 text-indigo-600 font-sans tracking-tight">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600">
              <Sparkles className="w-5 h-5 fill-indigo-500" />
            </span>
            <span className="text-xl sm:text-2xl font-black italic tracking-wider uppercase">Igniter</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg transition-all ${
                    isActive
                      ? 'text-indigo-600 bg-indigo-50/50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                {link.name}
                {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden sm:flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
              <Search className="w-5 h-5" />
            </button>
            <Link 
              to="/login" 
              className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2"
            >
              Log in
            </Link>
            <Link
              to="/register"
              className="text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-4.5 py-2.5 rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              Join Igniter
            </Link>
          </div>

          {/* Mobile Menu & Search Buttons */}
          <div className="flex sm:hidden items-center gap-2">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg">
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu Icon for Lg breakpoint when screen size is medium but not mobile */}
          <div className="hidden sm:flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-inner">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                  isActive
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`
              }
            >
              <div className="flex items-center justify-between">
                <span>{link.name}</span>
                {link.hasDropdown && <ChevronDown className="w-4 h-4 opacity-50" />}
              </div>
            </NavLink>
          ))}
          <hr className="border-slate-100 my-2" />
          <div className="flex flex-col gap-3 pt-2">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center py-3 text-base font-bold text-slate-600 hover:text-indigo-600 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center py-3 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-colors"
            >
              Join Igniter
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
