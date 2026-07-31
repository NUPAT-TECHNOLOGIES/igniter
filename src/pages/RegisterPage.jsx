import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, Star, User, Mail, Lock, Eye, EyeOff, Users, Sparkles, Code2, LineChart, Layout, Quote } from 'lucide-react';
import { FaGoogle, FaGithub, FaLinkedin } from 'react-icons/fa6';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);

  const handleRegister = (e) => {
    e.preventDefault();
    // After registration, redirect to onboarding wizard
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8 font-sans flex items-center justify-center">
      
      {/* Outer Card Container */}
      <div className="max-w-6xl w-full bg-white rounded-[32px] border border-slate-100 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 text-left">
        
        {/* ================= LEFT COLUMN: FORM (7 Cols) ================= */}
        <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between space-y-8">
          
          {/* Header Area */}
          <div className="space-y-6">
            
            {/* Top Logo */}
            <Link to="/" className="inline-flex items-center gap-2 text-indigo-600">
              <Zap className="w-6 h-6 fill-indigo-600 text-indigo-600 shrink-0" />
              <span className="text-xl font-extrabold text-slate-900 tracking-tight">Igniter</span>
            </Link>

            {/* Pill Badge */}
            <div>
              <div className="inline-flex items-center gap-1.5 bg-indigo-50/70 border border-indigo-100/80 px-3.5 py-1.5 rounded-full text-indigo-600 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
                <span>Join Africa's Home of Tech Talent</span>
              </div>
            </div>

            {/* Title & Subhead */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Create your<br />
                <span className="text-indigo-600">Igniter</span> account
              </h1>
              <p className="text-sm text-slate-500 font-normal max-w-md pt-1">
                Join thousands of builders, creators and problem solvers building the future together.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            
            {/* First Name */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">First name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="text"
                  required
                  placeholder="Enter your first name"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">Last name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="text"
                  required
                  placeholder="Enter your last name"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Create a password"
                  className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1.5">Confirm password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  placeholder="Confirm your password"
                  className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="terms"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
              />
              <label htmlFor="terms" className="text-xs text-slate-600 font-medium cursor-pointer">
                I agree to the <a href="#" className="text-indigo-600 font-bold hover:underline">Terms of Use</a> and <a href="#" className="text-indigo-600 font-bold hover:underline">Privacy Policy</a>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer mt-2"
            >
              Create Account
            </button>
          </form>

          {/* Social Logins */}
          <div className="space-y-4 pt-2">
            
            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="border-t border-slate-200 w-full" />
              <span className="bg-white px-3 text-[11px] text-slate-400 font-medium absolute">
                or continue with
              </span>
            </div>

            {/* 3 Social Buttons */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              
              {/* Google */}
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer"
              >
                <FaGoogle className="w-3.5 h-3.5 text-rose-500" />
                <span>Google</span>
              </button>

              {/* GitHub */}
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer"
              >
                <FaGithub className="w-3.5 h-3.5 text-slate-900" />
                <span>GitHub</span>
              </button>

              {/* LinkedIn */}
              <button
                type="button"
                className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-800 transition-all cursor-pointer"
              >
                <FaLinkedin className="w-3.5 h-3.5 text-sky-600" />
                <span>LinkedIn</span>
              </button>

            </div>
          </div>

          {/* Footer Sign in Link */}
          <div className="text-center pt-2">
            <p className="text-xs text-slate-500 font-medium">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                Sign in
              </Link>
            </p>
          </div>

        </div>

        {/* ================= RIGHT COLUMN: SHOWCASE (5 Cols) ================= */}
        <div className="lg:col-span-5 bg-[#f6f4fe] p-8 sm:p-10 flex flex-col justify-between space-y-6 relative overflow-hidden">
          
          {/* Subtle background dot texture */}
          <div style={{
            position: 'absolute', top: 0, right: 0, width: '180px', height: '180px', pointerEvents: 'none',
            backgroundImage: 'radial-gradient(circle, #cbd5e1 1.2px, transparent 1.2px)',
            backgroundSize: '16px 16px', opacity: 0.5
          }} />

          {/* Top Orbital Graphic — matching reference screenshot */}
          <div className="relative h-64 w-full flex items-center justify-center py-2">
            
            {/* Dotted orbital ring */}
            <div style={{
              position: 'absolute', width: '210px', height: '210px', borderRadius: '50%',
              border: '1.5px dashed #cbd5e1'
            }} />

            {/* Center Lightning Node — perfectly centered */}
            <div style={{
              width: '54px', height: '54px', borderRadius: '50%', background: 'white',
              boxShadow: '0 4px 20px rgba(99, 102, 241, 0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', zIndex: 10
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#6366f1" stroke="#6366f1" strokeWidth="1" style={{ display: 'block', margin: '0 auto' }}>
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>

            {/* Orbiting Avatar 1 — Top Lavender Girl (Larger purple circular tint) */}
            <div style={{
              position: 'absolute', top: '-5px', left: '50%', transform: 'translateX(-50%)',
              width: '84px', height: '84px', borderRadius: '50%',
              background: '#e0e7ff', border: '3px solid white',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              overflow: 'hidden', zIndex: 5
            }}>
              <img src="/builder_lavender.jpg" alt="Builder" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

            {/* Orbiting Avatar 2 — Left Black Shirt Guy */}
            <div style={{
              position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-30%)',
              width: '72px', height: '72px', borderRadius: '50%',
              background: '#e0e7ff', border: '3px solid white',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              overflow: 'hidden', zIndex: 5
            }}>
              <img src="/builder_blackshirt_guy.jpg" alt="Builder" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

            {/* Orbiting Avatar 3 — Right Bun Hair Girl */}
            <div style={{
              position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-20%)',
              width: '72px', height: '72px', borderRadius: '50%',
              background: '#e0e7ff', border: '3px solid white',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              overflow: 'hidden', zIndex: 5
            }}>
              <img src="/builder_bun_girl.jpg" alt="Builder" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

          </div>

          {/* Card 1: 12K+ Builders Onboarded (exact match of reference image) */}
          <div style={{
            background: 'white', borderRadius: '20px', padding: '22px 24px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)', border: '1px solid #f0f4f8',
            textAlign: 'left'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '26px', fontWeight: 900, color: '#0f172a', lineHeight: 1, letterSpacing: '-0.5px' }}>12K+</div>
                <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500, lineHeight: 1.3, marginTop: '6px' }}>
                  Builders<br />Onboarded
                </div>
              </div>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>

            {/* Wave sparkline graph matching reference screenshot */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
              <svg width="140" height="32" viewBox="0 0 140 32" fill="none">
                <path d="M 5 25 C 25 32, 45 18, 65 24 C 85 30, 105 10, 135 15"
                      stroke="#4338ca" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              </svg>
            </div>
          </div>

          {/* Card 2: Top Skills in Demand */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 border border-white/80 shadow-sm text-left space-y-3">
            <h4 className="text-xs font-extrabold text-slate-900 tracking-tight">Top Skills in Demand</h4>
            
            <div className="space-y-2.5 text-xs">
              {[
                { name: 'Python', count: '8,432', icon: '🐍', bg: 'bg-blue-50 text-blue-600' },
                { name: 'Machine Learning', count: '6,125', icon: '🤖', bg: 'bg-purple-50 text-purple-600' },
                { name: 'JavaScript', count: '5,764', icon: '⚡', bg: 'bg-amber-50 text-amber-600' },
                { name: 'Data Analysis', count: '4,980', icon: '📊', bg: 'bg-indigo-50 text-indigo-600' },
                { name: 'UI/UX Design', count: '3,210', icon: '🎨', bg: 'bg-rose-50 text-rose-600' },
              ].map((skill, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-6 h-6 rounded-md ${skill.bg} flex items-center justify-center text-xs shrink-0`}>
                      {skill.icon}
                    </span>
                    <span className="font-semibold text-slate-800">{skill.name}</span>
                  </div>
                  <span className="font-semibold text-slate-500">{skill.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Testimonial Quote */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 border border-white/80 shadow-sm text-left space-y-3">
            <div className="text-indigo-600 font-serif text-3xl leading-none">“</div>
            <p className="text-xs text-slate-700 font-medium leading-relaxed -mt-2">
              Igniter helped me connect, collaborate and land amazing opportunities.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <img
                src="/builder_blackshirt_guy.jpg"
                alt="David Okeke"
                className="w-9 h-9 rounded-full object-cover border border-slate-100"
              />
              <div>
                <div className="text-xs font-extrabold text-slate-900">David Okeke</div>
                <div className="text-[11px] text-slate-500 font-medium">Backend Engineer</div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
