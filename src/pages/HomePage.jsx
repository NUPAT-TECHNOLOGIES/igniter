import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Search, 
  ArrowRight, 
  Star, 
  Award, 
  Users, 
  Briefcase, 
  CheckCircle2, 
  Code2, 
  Sparkles, 
  Layers, 
  Layout, 
  Database, 
  BrainCircuit, 
  LineChart, 
  FolderGit2, 
  Compass, 
  ShieldCheck, 
  ChevronRight,
  UserCheck
} from 'lucide-react';

export default function HomePage() {
  
  // Data definitions to match the exact content of the image
  const partners = [
    { name: 'Google', color: 'text-slate-800 font-bold text-lg tracking-tight' },
    { name: 'Microsoft', color: 'text-slate-800 font-semibold text-lg tracking-tight' },
    { name: 'Flutterwave', color: 'text-slate-800 font-extrabold text-lg' },
    { name: 'moniepoint', color: 'text-slate-800 font-black text-lg' },
    { name: 'Intron', color: 'text-slate-800 font-bold text-lg' },
    { name: 'Andela', color: 'text-slate-800 font-semibold text-lg' },
    { name: 'MLH', color: 'text-slate-800 font-extrabold text-lg' },
    { name: 'NVIDIA', color: 'text-slate-800 font-black text-lg tracking-widest' },
  ];

  const builders = [
    {
      name: 'Offiong Bassey',
      role: 'ML Engineer',
      score: 96,
      projects: 18,
      circles: 6,
      rating: 4.9,
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    },
    {
      name: 'Esther David',
      role: 'Product Designer',
      score: 91,
      projects: 12,
      circles: 4,
      rating: 4.8,
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    },
    {
      name: 'David Okeke',
      role: 'Backend Engineer',
      score: 93,
      projects: 20,
      circles: 7,
      rating: 4.9,
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    },
    {
      name: 'Grace Samuel',
      role: 'Data Scientist',
      score: 90,
      projects: 15,
      circles: 5,
      rating: 4.7,
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    },
  ];

  const projects = [
    {
      title: 'EfiKai Voice Assistant',
      tag: 'AI / NLP',
      tagBg: 'bg-purple-50 text-purple-700 border-purple-100',
      desc: 'Voice AI for Efik language. Built with ASR, TTS and LLMs.',
      rating: 4.9,
      lang: 'Python',
      langColor: 'text-blue-500',
      builders: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=60&q=80'
      ],
      extraBuilders: 12,
      // Dashboard visual type
      type: 'voice'
    },
    {
      title: 'Fraud Detection System',
      tag: 'FinTech',
      tagBg: 'bg-blue-50 text-blue-700 border-blue-100',
      desc: 'ML powered fraud detection for financial transactions.',
      rating: 4.8,
      lang: 'Python',
      langColor: 'text-blue-500',
      builders: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=60&q=80'
      ],
      extraBuilders: 8,
      type: 'fraud'
    },
    {
      title: 'Crop Disease Detector',
      tag: 'Computer Vision',
      tagBg: 'bg-green-50 text-green-700 border-green-100',
      desc: 'Detecting and classifying crop diseases using CNN.',
      rating: 4.7,
      lang: 'PyTorch',
      langColor: 'text-orange-500',
      builders: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=60&q=80'
      ],
      extraBuilders: 6,
      type: 'leaves'
    },
    {
      title: 'Sales Analytics Dashboard',
      tag: 'Data Analytics',
      tagBg: 'bg-indigo-50 text-indigo-700 border-indigo-100',
      desc: 'Real-time sales insights and visualization for businesses.',
      rating: 4.8,
      lang: 'TypeScript',
      langColor: 'text-sky-500',
      builders: [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=60&q=80'
      ],
      extraBuilders: 10,
      type: 'analytics'
    }
  ];

  const jobs = [
    { title: 'Senior Backend Engineer', company: 'Flutterwave', loc: 'Remote', type: 'Full-time', badge: 'New' },
    { title: 'ML Engineer', company: 'Intron', loc: 'Lagos, Nigeria', type: 'Full-time', badge: '2d ago' },
    { title: 'Product Designer', company: 'Moniepoint', loc: 'Lagos, Nigeria', type: 'Full-time', badge: '3d ago' },
  ];

  const hackathons = [
    { title: 'Flutterwave API Challenge', prize: '₦5,000,000 Prize', participants: '2,145 Participants', days: '18 Days left', icon: '⚡' },
    { title: 'AI for Healthcare Challenge', prize: '$10,000 Prize', participants: '1,682 Participants', days: '12 Days left', icon: '🏥' }
  ];

  const roles = [
    { name: 'AI Engineers', count: '2,842 Builders', icon: <BrainCircuit className="w-5 h-5 text-purple-600" /> },
    { name: 'Backend', count: '4,562 Builders', icon: <Database className="w-5 h-5 text-rose-600" /> },
    { name: 'Frontend', count: '3,210 Builders', icon: <Layout className="w-5 h-5 text-amber-600" /> },
    { name: 'Data Scientists', count: '2,124 Builders', icon: <LineChart className="w-5 h-5 text-blue-600" /> },
    { name: 'Product Managers', count: '1,243 Builders', icon: <FolderGit2 className="w-5 h-5 text-orange-600" /> },
    { name: 'Designers', count: '1,876 Builders', icon: <Layers className="w-5 h-5 text-teal-600" /> },
    { name: 'QA Engineers', count: '1,098 Builders', icon: <UserCheck className="w-5 h-5 text-emerald-600" /> },
    { name: 'View all roles', count: 'See details', icon: <GridIcon className="w-5 h-5 text-indigo-600" />, isLink: true }
  ];

  return (
    <div className="font-sans text-slate-600 bg-white min-h-screen overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Hero Left Content */}
          <div className="space-y-5 sm:space-y-7 z-10 text-left pt-4 lg:pt-8">
            
            {/* Home of Tech Talent badge */}
            <div className="inline-flex items-center gap-1.5 bg-indigo-50/50 border border-indigo-100/80 px-3.5 py-1.5 rounded-full text-indigo-600 text-xs sm:text-sm font-semibold">
              <Star className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
              <span>Africa's Home of Tech Talent</span>
            </div>

            {/* Main Headline — matches reference exactly */}
            <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] font-sans">
              Build Together.<br />
              Get Discovered.<br />
              <span className="text-indigo-700">Get Hired.</span>
            </h1>

            {/* Paragraph Bio */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl font-normal leading-relaxed">
              Igniter is the professional network for builders, creators and problem solvers in Africa.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link 
                to="/explore" 
                className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:shadow-indigo-200 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                Explore Builders
              </Link>
              <Link 
                to="/register" 
                className="px-6 py-3.5 bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-50 text-slate-800 font-bold rounded-xl transition-all cursor-pointer"
              >
                Join Igniter for Free
              </Link>
            </div>

            {/* Search Box */}
            <div className="pt-4 max-w-md">
              <div className="relative group">
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search builders, projects, skills, companies..." 
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-slate-900 placeholder-slate-400 font-medium"
                />
              </div>
            </div>

          </div>

          {/* ===== Hero Right — floating images on white, NO box container ===== */}
          <div style={{ position: 'relative', width: '100%', height: '520px' }}>

            {/* Subtle dot-grid texture (matches the dotted pattern in reference) */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
              backgroundImage: 'radial-gradient(circle, #cbd5e1 1px, transparent 1px)',
              backgroundSize: '20px 20px',
              opacity: 0.35,
              borderRadius: '24px'
            }} />

            {/* Curved arrow doodle — left of hoodie guy */}
            <svg style={{ position:'absolute', top:'155px', left:'90px', width:'40px', height:'40px', opacity:0.35, zIndex:1 }}
                 viewBox="0 0 50 50" fill="none">
              <path d="M35 10 C20 8 8 20 12 36" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round"/>
              <path d="M9 30 L12 36 L18 32" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            {/* Curved arrow doodle — right of hoodie guy */}
            <svg style={{ position:'absolute', top:'170px', right:'175px', width:'38px', height:'38px', opacity:0.3, zIndex:1 }}
                 viewBox="0 0 50 50" fill="none">
              <path d="M15 10 C28 8 40 18 36 34" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round"/>
              <path d="M39 28 L36 34 L31 30" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>

            {/* ── PORTRAIT 1: Hoodie Guy — top, left of center ── */}
            <div style={{
              position: 'absolute', top: '10px', left: '130px',
              width: '185px', height: '200px',
              borderRadius: '20px', overflow: 'hidden',
              // border: '4px solid white',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              zIndex: 2
            }}>
              <img src="/builder_hoodie.jpg" alt="Builder hoodie"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

            {/* ── STAT CARD: 12K+ Builders Onboarded — top-right ── */}
            <div style={{
              position: 'absolute', top: '50px', right: '100px',
              background: 'white', borderRadius: '16px',
              padding: '16px 18px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
              border: '1px solid #e8edf5',
              minWidth: '155px',
              zIndex: 3
            }}>
              <div style={{ fontSize: '26px', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.5px', lineHeight: 1.1 }}>12K+</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginTop: '5px' }}>
                <div>
                  <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500, lineHeight: 1.4 }}>Builders</div>
                  <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500, lineHeight: 1.4 }}>Onboarded</div>
                </div>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="1.4"
                     strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
            </div>

            {/* ── PORTRAIT 2: Lavender Girl — bottom-left ── */}
            <div style={{
              position: 'absolute', top: '210px', left: '10px',
              width: '162px', height: '178px',
              borderRadius: '18px', overflow: 'hidden',
              // border: '4px solid white',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              zIndex: 2
            }}>
              <img src="/builder_lavender.jpg" alt="Builder lavender"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

            {/* ── PORTRAIT 3: Black Shirt Guy — bottom-center (tallest) ── */}
            <div style={{
              position: 'absolute', top: '210px', left: '225px',
              width: '180px', height: '200px',
              borderRadius: '18px', overflow: 'hidden',
              // border: '4px solid white',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              zIndex: 2
            }}>
              <img src="/builder_blackshirt_guy.jpg" alt="Builder black shirt"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

            {/* ── PORTRAIT 4: Bun Hair Girl — bottom-right ── */}
            <div style={{
              position: 'absolute', top: '220px', right: '20px',
              width: '135px', height: '158px',
              borderRadius: '18px', overflow: 'hidden',
              // border: '4px solid white',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              zIndex: 2
            }}>
              <img src="/builder_bun_girl.jpg" alt="Builder bun"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
            </div>

            {/* ── STAT CARD: 2K+ Projects Built — bottom-left ── */}
            <div style={{
              position: 'absolute', bottom: '12px', left: '10px',
              background: 'white', borderRadius: '16px',
              padding: '14px 16px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
              border: '1px solid #e8edf5',
              minWidth: '140px',
              zIndex: 3
            }}>
              <div style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.5px', lineHeight: 1.1 }}>2K+</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginTop: '5px' }}>
                <div>
                  <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500, lineHeight: 1.4 }}>Projects</div>
                  <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500, lineHeight: 1.4 }}>Built</div>
                </div>
                <div style={{ background: '#f0fdf4', padding: '6px', borderRadius: '10px', display: 'flex' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.2"
                       strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"/>
                    <polyline points="8 6 2 12 8 18"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* ── STAT CARD: 500+ Companies Hiring — bottom-right ── */}
            <div style={{
              position: 'absolute', bottom: '1px', right: '140px',
              background: 'white', borderRadius: '16px',
              padding: '14px 16px',
              boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
              border: '1px solid #e8edf5',
              minWidth: '140px',
              zIndex: 3
            }}>
              <div style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.5px', lineHeight: 1.1 }}>500+</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginTop: '5px' }}>
                <div>
                  <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500, lineHeight: 1.4 }}>Companies</div>
                  <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 500, lineHeight: 1.4 }}>Hiring</div>
                </div>
                <div style={{ background: '#fff7ed', padding: '6px', borderRadius: '10px', display: 'flex' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.2"
                       strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </div>
              </div>
            </div>

          </div>
          {/* ============================================================ */}

        </div>
      </section>


      {/* 2. PARTNER LOGOS — colored brand logos */}
      <section className="bg-white py-10 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-slate-400 uppercase">
            Trusted by innovative companies and organizations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-y-8 gap-x-10 sm:gap-x-14 lg:gap-x-16">

            {/* Google */}
            <svg height="28" viewBox="0 0 120 40" className="opacity-80 hover:opacity-100 transition-opacity" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="30" fontFamily="'Product Sans',sans-serif" fontSize="30" fontWeight="700">
                <tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">o</tspan><tspan fill="#FBBC05">o</tspan><tspan fill="#4285F4">g</tspan><tspan fill="#34A853">l</tspan><tspan fill="#EA4335">e</tspan>
              </text>
            </svg>

            {/* Microsoft */}
            <svg height="26" viewBox="0 0 130 26" xmlns="http://www.w3.org/2000/svg" className="opacity-80 hover:opacity-100 transition-opacity">
              <rect x="0" y="0" width="11" height="11" fill="#F25022"/>
              <rect x="13" y="0" width="11" height="11" fill="#7FBA00"/>
              <rect x="0" y="13" width="11" height="11" fill="#00A4EF"/>
              <rect x="13" y="13" width="11" height="11" fill="#FFB900"/>
              <text x="30" y="19" fontFamily="'Segoe UI',sans-serif" fontSize="16" fontWeight="600" fill="#737373">Microsoft</text>
            </svg>

            {/* Flutterwave */}
            <svg height="26" viewBox="0 0 155 26" xmlns="http://www.w3.org/2000/svg" className="opacity-80 hover:opacity-100 transition-opacity">
              <circle cx="10" cy="13" r="10" fill="#F5A623"/>
              <circle cx="10" cy="13" r="5" fill="#FF4B4B"/>
              <text x="26" y="19" fontFamily="'Inter',sans-serif" fontSize="15" fontWeight="700" fill="#1A1A2E">Flutterwave</text>
            </svg>

            {/* Moniepoint */}
            <svg height="26" viewBox="0 0 145 26" xmlns="http://www.w3.org/2000/svg" className="opacity-80 hover:opacity-100 transition-opacity">
              <rect x="0" y="4" width="18" height="18" rx="4" fill="#0B3D91"/>
              <text x="4" y="17" fontFamily="'Inter',sans-serif" fontSize="11" fontWeight="900" fill="white">M</text>
              <text x="24" y="19" fontFamily="'Inter',sans-serif" fontSize="15" fontWeight="700" fill="#0B3D91">moniepoint</text>
            </svg>

            {/* Andela */}
            <svg height="26" viewBox="0 0 100 26" xmlns="http://www.w3.org/2000/svg" className="opacity-80 hover:opacity-100 transition-opacity">
              <circle cx="11" cy="13" r="11" fill="#2D2D8E"/>
              <text x="5" y="18" fontFamily="'Inter',sans-serif" fontSize="13" fontWeight="900" fill="white">A</text>
              <text x="26" y="19" fontFamily="'Inter',sans-serif" fontSize="15" fontWeight="700" fill="#2D2D8E">Andela</text>
            </svg>

            {/* MLH */}
            <svg height="26" viewBox="0 0 70 26" xmlns="http://www.w3.org/2000/svg" className="opacity-80 hover:opacity-100 transition-opacity">
              <rect x="0" y="0" width="66" height="26" rx="6" fill="#E0247F"/>
              <text x="10" y="19" fontFamily="'Inter',sans-serif" fontSize="15" fontWeight="900" fill="white">MLH</text>
            </svg>

            {/* NVIDIA */}
            <svg height="26" viewBox="0 0 105 26" xmlns="http://www.w3.org/2000/svg" className="opacity-80 hover:opacity-100 transition-opacity">
              <rect x="0" y="0" width="100" height="26" rx="4" fill="#76B900"/>
              <text x="8" y="19" fontFamily="'Inter',sans-serif" fontSize="14" fontWeight="900" fill="white" letterSpacing="1">NVIDIA</text>
            </svg>

          </div>
        </div>
      </section>

      {/* 3. TRENDING BUILDERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header row */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Trending Builders</h2>
          <Link to="/explore" className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
            View all builders <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards row with nav arrow */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {[
              { name: 'Offiong Bassey', role: 'ML Engineer',        score: 96, projects: 18, circles: 6, rating: 4.9, img: '/builder_hoodie.jpg' },
              { name: 'Esther David',   role: 'Product Designer',   score: 91, projects: 12, circles: 4, rating: 4.8, img: '/builder_lavender.jpg' },
              { name: 'David Okeke',    role: 'Backend Engineer',   score: 93, projects: 20, circles: 7, rating: 4.9, img: '/builder_blackshirt_guy.jpg' },
              { name: 'Grace Samuel',   role: 'Data Scientist',     score: 90, projects: 15, circles: 5, rating: 4.7, img: '/builder_bun_girl.jpg' },
            ].map((builder, idx) => (
              <div key={idx} style={{
                background: 'white',
                borderRadius: '16px',
                border: '1px solid #f0f4f8',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                padding: '20px 18px 16px',
                cursor: 'pointer',
                transition: 'box-shadow 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(99,102,241,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {/* Top row: photo + name/role + score badge */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', marginBottom: '14px' }}>

                  {/* Photo with lavender circle bg */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                    <div style={{
                      width: '56px', height: '56px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #e0e7ff 0%, #ede9fe 100%)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, overflow: 'hidden'
                    }}>
                      <img src={builder.img} alt={builder.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', borderRadius: '50%' }} />
                    </div>

                    {/* Name + role */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 800, color: '#0f172a', fontSize: '14px', lineHeight: 1.3 }}>{builder.name}</span>
                        {/* Blue verified checkmark */}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                          <circle cx="12" cy="12" r="12" fill="#6366f1"/>
                          <path d="M7 12.5l3.5 3.5 6.5-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 500, marginTop: '1px' }}>{builder.role}</div>
                      <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500, marginTop: '4px' }}>Builder Score</div>
                    </div>
                  </div>

                  {/* Circular score badge */}
                  <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                      width: '44px', height: '44px', borderRadius: '50%',
                      border: '2.5px solid #10b981',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'white',
                      boxShadow: '0 0 0 4px #f0fdf4'
                    }}>
                      <span style={{ fontWeight: 900, fontSize: '15px', color: '#0f172a', letterSpacing: '-0.5px' }}>{builder.score}</span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: '1px', background: '#f1f5f9', margin: '0 -18px 14px' }} />

                {/* Stats row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px', textAlign: 'center' }}>
                  {/* Projects */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '2px' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                      </svg>
                      <span style={{ fontWeight: 800, fontSize: '14px', color: '#0f172a' }}>{builder.projects}</span>
                    </div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Projects</div>
                  </div>

                  {/* Circles */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '2px' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                      <span style={{ fontWeight: 800, fontSize: '14px', color: '#0f172a' }}>{builder.circles}</span>
                    </div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Circles</div>
                  </div>

                  {/* Rating */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginBottom: '2px' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1.5">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                      <span style={{ fontWeight: 800, fontSize: '14px', color: '#0f172a' }}>{builder.rating}</span>
                    </div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Rating</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right nav arrow — exactly as in reference */}
          <button
            style={{
              position: 'absolute', top: '50%', right: '-22px', transform: 'translateY(-50%)',
              width: '44px', height: '44px', borderRadius: '50%',
              background: 'white', border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', zIndex: 10
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white">
        {/* Header row */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Featured Projects</h2>
          <Link to="/projects" className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
            View all projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Cards grid with nav arrow */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'EfikAI Voice Assistant',
                tag: 'AI / NLP',
                desc: 'Voice AI for Efik language. Built with ASR, TTS and LLMs.',
                rating: 4.9,
                lang: 'Python',
                extra: 12,
                img: '/project_efikai.jpg',
                avatars: [
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=60&q=80'
                ]
              },
              {
                title: 'Fraud Detection System',
                tag: 'FinTech',
                desc: 'ML powered fraud detection for financial transactions.',
                rating: 4.8,
                lang: 'Python',
                extra: 8,
                img: '/project_fraud.jpg',
                avatars: [
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=60&q=80'
                ]
              },
              {
                title: 'Crop Disease Detector',
                tag: 'Computer Vision',
                desc: 'Detecting and classifying crop diseases using CNN.',
                rating: 4.7,
                lang: 'PyTorch',
                extra: 6,
                img: '/project_crop.jpg',
                avatars: [
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=60&q=80'
                ]
              },
              {
                title: 'Sales Analytics Dashboard',
                tag: 'Data Analytics',
                desc: 'Real-time sales insights and visualization for businesses.',
                rating: 4.8,
                lang: 'TypeScript',
                extra: 10,
                img: '/project_sales.jpg',
                avatars: [
                  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=60&q=80',
                  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=60&q=80'
                ]
              }
            ].map((proj, idx) => (
              <div key={idx} style={{
                background: 'white',
                borderRadius: '16px',
                border: '1px solid #f0f4f8',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                cursor: 'pointer',
                transition: 'box-shadow 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(99,102,241,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >

                {/* Cover graphic */}
                <div style={{ position: 'relative', width: '100%', height: '148px', overflow: 'hidden', background: '#0f172a' }}>
                  <img src={proj.img} alt={proj.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />

                  {/* Overlaid pill tag badge */}
                  <div style={{
                    position: 'absolute', bottom: '10px', left: '10px',
                    background: 'rgba(255, 255, 255, 0.94)',
                    backdropFilter: 'blur(4px)',
                    padding: '4px 10px',
                    borderRadius: '8px',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#6366f1',
                    border: '1px solid rgba(224, 231, 255, 0.8)',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
                  }}>
                    {proj.tag}
                  </div>
                </div>

                {/* Body content */}
                <div style={{ padding: '16px 16px 14px', flex: 1, display: 'flex', flexDirection: 'column', justify: 'space-between' }}>
                  <div>
                    <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginBottom: '6px', lineHeight: 1.3 }}>
                      {proj.title}
                    </h3>
                    <p style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.45, margin: 0 }}>
                      {proj.desc}
                    </p>
                  </div>

                  {/* Bottom meta bar */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9'
                  }}>

                    {/* Team avatars */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <div style={{ display: 'flex', marginLeft: '4px' }}>
                        {proj.avatars.map((av, avIdx) => (
                          <img key={avIdx} src={av} alt="Team" style={{
                            width: '22px', height: '22px', borderRadius: '50%',
                            objectFit: 'cover', border: '2px solid white',
                            marginLeft: avIdx > 0 ? '-6px' : '0'
                          }} />
                        ))}
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', marginLeft: '2px' }}>+{proj.extra}</span>
                    </div>

                    {/* Rating star */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1.5">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                      </svg>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a' }}>{proj.rating}</span>
                    </div>

                    {/* Language tag */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '11px', fontWeight: 600, color: '#64748b' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="16 18 22 12 16 6"/>
                        <polyline points="8 6 2 12 8 18"/>
                      </svg>
                      <span>{proj.lang}</span>
                    </div>

                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Right nav arrow */}
          <button
            style={{
              position: 'absolute', top: '50%', right: '-22px', transform: 'translateY(-50%)',
              width: '44px', height: '44px', borderRadius: '50%',
              background: 'white', border: '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', zIndex: 10
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </section>

      {/* 5. OPEN OPPORTUNITIES, LIVE HACKATHONS & CAREER CTA CARD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-white font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Card 1: Open Opportunities */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            border: '1px solid #f0f4f8',
            boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
            padding: '24px 22px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>Open Opportunities</h3>
                <Link to="/jobs" style={{ fontSize: '13px', fontWeight: 600, color: '#6366f1', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  View all jobs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Job items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                
                {/* Job 1 */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src="/builder_blackshirt_guy.jpg" alt="Recruiter" style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Senior Backend Engineer</div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Flutterwave</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Remote</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Full-time</span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#7e22ce', background: '#f3e8ff', padding: '2px 8px', borderRadius: '6px' }}>New</span>
                  </div>
                </div>

                {/* Job 2 */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src="/builder_hoodie.jpg" alt="Recruiter" style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>ML Engineer</div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Intron</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Lagos, Nigeria</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Full-time</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>2d ago</span>
                  </div>
                </div>

                {/* Job 3 */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img src="/builder_lavender.jpg" alt="Recruiter" style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Product Designer</div>
                      <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Moniepoint</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Lagos, Nigeria</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>Full-time</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>3d ago</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom outline button */}
            <Link to="/jobs" style={{
              marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              width: '100%', padding: '12px', borderRadius: '12px',
              border: '1px solid #f1f5f9', background: '#fafafb',
              fontSize: '13px', fontWeight: 700, color: '#6366f1',
              transition: 'background 0.2s, border-color 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#f5f3ff'; e.currentTarget.style.borderColor = '#ddd6fe'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#fafafb'; e.currentTarget.style.borderColor = '#f1f5f9'; }}
            >
              Browse all jobs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 2: Live Hackathons */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            border: '1px solid #f0f4f8',
            boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
            padding: '24px 22px',
            display: 'flex',
            flexDirection: 'column',
            justify: 'space-between'
          }}>
            <div>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>Live Hackathons</h3>
                <Link to="/hackathons" style={{ fontSize: '13px', fontWeight: 600, color: '#6366f1', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  View all hackathons <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Hackathon list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* Hackathon 1 */}
                <div style={{ display: 'flex', gap: '14px' }}>
                  <img src="/hackathon_flutterwave.jpg" alt="Flutterwave API" style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Flutterwave API Challenge</div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#6366f1', marginTop: '3px' }}>₦5,000,000 Prize</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px', fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>
                      <span>2,145 Participants</span>
                      <span>18 Days left</span>
                    </div>
                  </div>
                </div>

                {/* Hackathon 2 */}
                <div style={{ display: 'flex', gap: '14px' }}>
                  <img src="/hackathon_ai.jpg" alt="AI Healthcare" style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>AI for Healthcare Challenge</div>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#6366f1', marginTop: '3px' }}>$10,000 Prize</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '6px', fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>
                      <span>1,682 Participants</span>
                      <span>12 Days left</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom outline button */}
            <Link to="/hackathons" style={{
              marginTop: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              width: '100%', padding: '12px', borderRadius: '12px',
              border: '1px solid #f1f5f9', background: '#fafafb',
              fontSize: '13px', fontWeight: 700, color: '#6366f1',
              transition: 'background 0.2s, border-color 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#f5f3ff'; e.currentTarget.style.borderColor = '#ddd6fe'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#fafafb'; e.currentTarget.style.borderColor = '#f1f5f9'; }}
            >
              Explore all hackathons <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 3: Build your career CTA (Vibrant Purple Background) */}
          <div style={{
            background: 'linear-gradient(135deg, #5850ec 0%, #4f46e5 100%)',
            borderRadius: '20px',
            padding: '28px 24px',
            color: 'white',
            boxShadow: '0 8px 30px rgba(79, 70, 229, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justify: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Left Content */}
            <div style={{ flex: 1, zIndex: 2, paddingRight: '12px' }}>
              <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'white', lineHeight: 1.25, tracking: '-0.5px' }}>
                Build your career.<br />Your way.
              </h3>
              <p style={{ fontSize: '12px', color: '#e0e7ff', marginTop: '12px', marginBottom: '22px', lineHeight: 1.5, maxWidth: '210px' }}>
                Join builder circles, collaborate on real projects and grow your network.
              </p>
              <Link to="/register" style={{
                display: 'inline-block',
                background: 'white',
                color: '#4f46e5',
                fontSize: '13px',
                fontWeight: 800,
                padding: '11px 20px',
                borderRadius: '12px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
                transition: 'transform 0.2s, background 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                Create Free Profile
              </Link>
            </div>

            {/* Right Orbital Network Graphic */}
            <div style={{ position: 'relative', width: '130px', height: '130px', flexShrink: 0, zIndex: 2 }}>
              
              {/* Dotted orbital ring */}
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                border: '1.5px dashed rgba(255, 255, 255, 0.35)'
              }} />

              {/* Center lightning node */}
              <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.25)', backdropFilter: 'blur(4px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 16px rgba(255, 255, 255, 0.4)'
              }}>
                <span style={{ fontSize: '18px', color: 'white' }}>⚡</span>
              </div>

              {/* 4 Outer node avatar portraits */}
              {/* Top Node */}
              <img src="/builder_hoodie.jpg" alt="Node" style={{
                position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)',
                width: '28px', height: '28px', borderRadius: '50%', border: '2px solid white', objectFit: 'cover'
              }} />

              {/* Bottom Node */}
              <img src="/builder_blackshirt_guy.jpg" alt="Node" style={{
                position: 'absolute', bottom: '-10px', left: '50%', transform: 'translateX(-50%)',
                width: '28px', height: '28px', borderRadius: '50%', border: '2px solid white', objectFit: 'cover'
              }} />

              {/* Left Node */}
              <img src="/builder_lavender.jpg" alt="Node" style={{
                position: 'absolute', left: '-10px', top: '50%', transform: 'translateY(-50%)',
                width: '28px', height: '28px', borderRadius: '50%', border: '2px solid white', objectFit: 'cover'
              }} />

              {/* Right Node */}
              <img src="/builder_bun_girl.jpg" alt="Node" style={{
                position: 'absolute', right: '-10px', top: '50%', transform: 'translateY(-50%)',
                width: '28px', height: '28px', borderRadius: '50%', border: '2px solid white', objectFit: 'cover'
              }} />

            </div>

          </div>

        </div>
      </section>

      {/* 6. DISCOVER BY ROLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white font-sans">
        <div className="mb-6 text-left">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Discover by Role</h2>
        </div>

        {/* 8-column grid layout */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          
          {/* 1. AI Engineers */}
          <div style={{
            background: 'white', borderRadius: '14px', border: '1px solid #f1f5f9',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', padding: '14px 12px',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#f3e8ff', color: '#9333ea',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <BrainCircuit className="w-4 h-4" />
            </div>
            <div style={{ minWidth: 0, textAlign: 'left' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>AI Engineers</div>
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>2,842 Builders</div>
            </div>
          </div>

          {/* 2. Backend */}
          <div style={{
            background: 'white', borderRadius: '14px', border: '1px solid #f1f5f9',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', padding: '14px 12px',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#ffe4e6', color: '#e11d48',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Database className="w-4 h-4" />
            </div>
            <div style={{ minWidth: 0, textAlign: 'left' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Backend</div>
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>4,562 Builders</div>
            </div>
          </div>

          {/* 3. Frontend */}
          <div style={{
            background: 'white', borderRadius: '14px', border: '1px solid #f1f5f9',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', padding: '14px 12px',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#fef3c7', color: '#d97706',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Layout className="w-4 h-4" />
            </div>
            <div style={{ minWidth: 0, textAlign: 'left' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Frontend</div>
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>3,210 Builders</div>
            </div>
          </div>

          {/* 4. Data Scientists */}
          <div style={{
            background: 'white', borderRadius: '14px', border: '1px solid #f1f5f9',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', padding: '14px 12px',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#ede9fe', color: '#7c3aed',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <LineChart className="w-4 h-4" />
            </div>
            <div style={{ minWidth: 0, textAlign: 'left' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Data Scientists</div>
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>2,124 Builders</div>
            </div>
          </div>

          {/* 5. Product Managers */}
          <div style={{
            background: 'white', borderRadius: '14px', border: '1px solid #f1f5f9',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', padding: '14px 12px',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#ffedd5', color: '#ea580c',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <FolderGit2 className="w-4 h-4" />
            </div>
            <div style={{ minWidth: 0, textAlign: 'left' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Product Managers</div>
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>1,243 Builders</div>
            </div>
          </div>

          {/* 6. Designers */}
          <div style={{
            background: 'white', borderRadius: '14px', border: '1px solid #f1f5f9',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', padding: '14px 12px',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#ccfbf1', color: '#0d9488',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <Layers className="w-4 h-4" />
            </div>
            <div style={{ minWidth: 0, textAlign: 'left' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>Designers</div>
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>1,876 Builders</div>
            </div>
          </div>

          {/* 7. QA Engineers */}
          <div style={{
            background: 'white', borderRadius: '14px', border: '1px solid #f1f5f9',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', padding: '14px 12px',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: '#dcfce7', color: '#16a34a',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}>
              <UserCheck className="w-4 h-4" />
            </div>
            <div style={{ minWidth: 0, textAlign: 'left' }}>
              <div style={{ fontSize: '13px', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>QA Engineers</div>
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 500, marginTop: '2px' }}>1,098 Builders</div>
            </div>
          </div>

          {/* 8. View all roles */}
          <Link to="/explore" style={{
            background: 'white', borderRadius: '14px', border: '1px solid #f1f5f9',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)', padding: '14px 12px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', textDecoration: 'none', transition: 'transform 0.2s'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <GridIcon style={{ width: '18px', height: '18px', color: '#6366f1', marginBottom: '4px' }} />
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#0f172a' }}>View all roles</span>
          </Link>

        </div>
      </section>

      {/* 7. READY TO GET DISCOVERED? CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-white font-sans">
        <div style={{
          background: '#f8f7fe',
          border: '1px solid #ede9fe',
          borderRadius: '20px',
          padding: '36px 24px',
          display: 'flex',
          // flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: '18px' 
        }}>
          <div style={{ textAlign: 'center', maxWidth: '520px' }}>
            <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#4338ca', letterSpacing: '-0.3px', margin: 0 }}>
              Ready to get discovered?
            </h3>
            <p style={{ fontSize: '14px', color: '#64748b', marginTop: '6px', margin: 0, fontWeight: 500, lineHeight: 1.5 }}>
              Create your profile, showcase your work and land your next opportunity.
            </p>
          </div>

          <Link to="/register" style={{
            background: '#6366f1',
            color: 'white',
            fontWeight: 700,
            fontSize: '14px',
            padding: '12px 28px',
            borderRadius: '12px',
            boxShadow: '0 4px 14px rgba(99, 102, 241, 0.25)',
            textDecoration: 'none',
            transition: 'background 0.2s, transform 0.2s'
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#4f46e5'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#6366f1'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Join Igniter for Free
          </Link>
        </div>
      </section>

    </div>
  );
}

// Simple supporting icon components to avoid missing imports
function GridIcon(props) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  );
}
