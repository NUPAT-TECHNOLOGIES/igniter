import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Star, Mail, Lock, Eye, EyeOff, FolderCode, ArrowRight } from 'lucide-react';
import { FaGoogle, FaGithub, FaLinkedin } from 'react-icons/fa6';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8 font-sans flex items-center justify-center">
      
      {/* Outer Card Container */}
      <div className="max-w-6xl w-full bg-white rounded-[32px] border border-slate-100 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 text-left">
        
        {/* ================= LEFT COLUMN: LOGIN FORM (7 Cols) ================= */}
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
                <span>Welcome back 👋</span>
              </div>
            </div>

            {/* Title & Subhead */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Welcome back to<br />
                <span className="text-indigo-600">Igniter</span>
              </h1>
              <p className="text-sm text-slate-500 font-normal max-w-md pt-1">
                Sign in to continue building, collaborating and growing your career.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            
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
                  placeholder="Enter your password"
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

            {/* Remember Me & Forgot Password Row */}
            <div className="flex items-center justify-between text-xs pt-1">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500 cursor-pointer"
                />
                <label htmlFor="remember" className="text-slate-700 font-medium cursor-pointer">
                  Remember me
                </label>
              </div>
              <a href="#" className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer mt-2"
            >
              Sign In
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

          {/* Footer Sign Up Link */}
          <div className="text-center pt-2">
            <p className="text-xs text-slate-500 font-medium">
              Don't have an account?{' '}
              <Link to="/register" className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                Sign up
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

          {/* Top Orbital Graphic — matching reference image for Login */}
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

            {/* Orbiting Avatar 1 — Top Hoodie Guy (Larger purple circular container) */}
            <div style={{
              position: 'absolute', top: '-5px', left: '50%', transform: 'translateX(-50%)',
              width: '84px', height: '84px', borderRadius: '50%',
              background: '#e0e7ff', border: '3px solid white',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              overflow: 'hidden', zIndex: 5
            }}>
              <img src="/builder_hoodie.jpg" alt="Builder" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

            {/* Orbiting Avatar 2 — Left Lavender Girl */}
            <div style={{
              position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-30%)',
              width: '72px', height: '72px', borderRadius: '50%',
              background: '#e0e7ff', border: '3px solid white',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              overflow: 'hidden', zIndex: 5
            }}>
              <img src="/builder_lavender.jpg" alt="Builder" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

            {/* Orbiting Avatar 3 — Right Black Shirt Guy */}
            <div style={{
              position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-20%)',
              width: '72px', height: '72px', borderRadius: '50%',
              background: '#e0e7ff', border: '3px solid white',
              boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
              overflow: 'hidden', zIndex: 5
            }}>
              <img src="/builder_blackshirt_guy.jpg" alt="Builder" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

          </div>

          {/* Card 1: 2K+ Projects Built (exact match of reference image screenshot) */}
          <div style={{
            background: 'white', borderRadius: '20px', padding: '22px 24px 18px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)', border: '1px solid #f0f4f8',
            textAlign: 'left'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '26px', fontWeight: 900, color: '#0f172a', lineHeight: 1, letterSpacing: '-0.5px' }}>2K+</div>
                <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500, lineHeight: 1.3, marginTop: '6px' }}>
                  Projects<br />Built
                </div>
              </div>

              {/* Exact green outline folder icon with </> inside */}
              <div style={{ flexShrink: 0 }}>
                <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                  <path d="M4 11C4 8.79086 5.79086 7 8 7H13.1716C14.2325 7 15.25 7.42143 16 8.17157L17.8284 10H28C30.2091 10 32 11.7909 32 14V25C32 27.2091 30.2091 29 28 29H8C5.79086 29 4 27.2091 4 25V11Z"
                        stroke="#16a34a" strokeWidth="2.2" strokeLinejoin="round" fill="none" />
                  <path d="M12 18.5L9.5 20.5L12 22.5" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M24 18.5L26.5 20.5L24 22.5" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M19.5 17.5L16.5 23.5" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* Exact green multi-wave sparkline graph with soft gradient fill */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
              <svg width="150" height="42" viewBox="0 0 150 42" fill="none">
                <defs>
                  <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16a34a" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#16a34a" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Area fill under curve */}
                <path d="M 5 32 Q 22 36, 38 28 T 72 26 T 106 16 T 142 8 L 142 42 L 5 42 Z" fill="url(#greenGradient)" />
                {/* Wave line stroke */}
                <path d="M 5 32 Q 22 36, 38 28 T 72 26 T 106 16 T 142 8" stroke="#16a34a" strokeWidth="2.4" strokeLinecap="round" fill="none" />
              </svg>
            </div>
          </div>

          {/* Card 2: Active Opportunities (matching reference image) */}
          <div style={{
            background: 'white', borderRadius: '20px', padding: '20px 22px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)', border: '1px solid #f0f4f8',
            textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '14px'
          }}>
            <h4 style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
              Active Opportunities
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              {/* Job 1 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src="/builder_blackshirt_guy.jpg" alt="Job" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Backend Engineer</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>Flutterwave</div>
                  </div>
                </div>
                <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Remote</span>
              </div>

              {/* Job 2 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src="/builder_hoodie.jpg" alt="Job" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>ML Engineer</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>Intron</div>
                  </div>
                </div>
                <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Lagos, NG</span>
              </div>

              {/* Job 3 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src="/builder_lavender.jpg" alt="Job" style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Product Designer</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>Moniepoint</div>
                  </div>
                </div>
                <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Remote</span>
              </div>

            </div>

            <Link to="/jobs" style={{ fontSize: '12px', fontWeight: 700, color: '#6366f1', display: 'inline-flex', alignItems: 'center', gap: '4px', paddingTop: '4px' }}>
              View all jobs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Testimonial Quote */}
          <div style={{
            background: 'white', borderRadius: '20px', padding: '20px 22px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)', border: '1px solid #f0f4f8',
            textAlign: 'left'
          }}>
            <div style={{ fontSize: '28px', color: '#6366f1', fontFamily: 'serif', lineHeight: 1 }}>“</div>
            <p style={{ fontSize: '12px', color: '#334155', fontWeight: 500, lineHeight: 1.5, marginTop: '2px', marginBottom: '14px' }}>
              Found my dream job and amazing collaborators through Igniter.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img
                src="/builder_lavender.jpg"
                alt="Esther David"
                style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a' }}>Esther David</div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 500 }}>Product Designer</div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
