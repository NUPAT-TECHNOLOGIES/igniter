import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Zap, Code, Users, CheckCircle2, ArrowRight, Sparkles, Sprout, BarChart3, Rocket, Edit3, Search, Plus, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';

// All skill tags matching reference image
const ALL_SKILLS = [
  'React', 'TypeScript', 'JavaScript',
  'Python', 'Node.js', 'Express.js',
  'MongoDB', 'PostgreSQL', 'Tailwind CSS',
  'Next.js', 'Docker', 'AWS', 'GraphQL',
];

// Squad communities for slide 8
const SQUADS = [
  {
    id: 1, name: 'AI & Machine Learning Hub', members: '2.4K members', tag: 'AI/ML', icon: '🤖',
    avatars: ['/builder_lavender.jpg', '/builder_hoodie.jpg', '/builder_bun_girl.jpg'],
  },
  {
    id: 2, name: 'Fullstack Africa', members: '1.8K members', tag: 'Web Development', icon: '🌍',
    avatars: ['/builder_blackshirt_guy.jpg', '/builder_lavender.jpg', '/builder_hoodie.jpg'],
  },
  {
    id: 3, name: 'React Developers Community', members: '1.6K members', tag: 'React', icon: '⚛️',
    avatars: ['/builder_hoodie.jpg', '/builder_bun_girl.jpg', '/builder_lavender.jpg'],
  },
  {
    id: 4, name: 'Backend Engineers Guild', members: '1.2K members', tag: 'Backend', icon: '⚙️',
    avatars: ['/builder_bun_girl.jpg', '/builder_blackshirt_guy.jpg', '/builder_hoodie.jpg'],
  },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  // User selection states
  const [userType, setUserType] = useState('developer');
  const [selectedRoles, setSelectedRoles] = useState(['Frontend Developer', 'Fullstack Developer']);
  const [experienceLevel, setExperienceLevel] = useState('Intermediate');
  const [skills, setSkills] = useState(['React', 'TypeScript', 'Python', 'MongoDB']);
  const [skillSearch, setSkillSearch] = useState('');
  const [customSkill, setCustomSkill] = useState('');
  const [bio, setBio] = useState('Passionate fullstack developer who enjoys building scalable web applications and solving real-world problems.');
  const [joinedSquads, setJoinedSquads] = useState([]);

  const totalSteps = 8;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/');
    }
  };

  const handleSkip = () => navigate('/');

  const toggleRole = (role) => {
    setSelectedRoles(prev =>
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  const toggleSkill = (skill) => {
    setSkills(prev =>
      prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
    );
  };

  const toggleSquad = (id) => {
    setJoinedSquads(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const addCustomSkill = () => {
    const trimmed = customSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills(prev => [...prev, trimmed]);
      setCustomSkill('');
    }
  };

  const filteredSkills = ALL_SKILLS.filter(s =>
    s.toLowerCase().includes(skillSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50/60 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">

      {/* Outer Card Window */}
      <div className="max-w-xl w-full bg-white rounded-[32px] border border-slate-100 shadow-2xl p-6 sm:p-10 text-center relative overflow-hidden flex flex-col justify-between min-h-[620px]">

        {/* Top Header Row */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="inline-flex items-center gap-1.5 text-indigo-600">
              <Zap className="w-5 h-5 fill-indigo-600 text-indigo-600 shrink-0" />
              <span className="text-lg font-extrabold text-slate-900 tracking-tight">Igniter</span>
            </Link>
            <button
              onClick={handleSkip}
              className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
            >
              {currentStep === 8 ? 'Explore later' : 'Skip'}
            </button>
          </div>

          {/* Stepper Progress Dots */}
          <div className="flex flex-col items-center space-y-1.5 mb-8">
            <div className="flex items-center gap-2">
              {Array.from({ length: totalSteps }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx + 1 === currentStep ? 'w-6 bg-indigo-600'
                    : idx + 1 < currentStep ? 'w-2 bg-indigo-300'
                    : 'w-2 bg-slate-200'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-slate-400">{currentStep} of {totalSteps}</span>
          </div>
        </div>


        {/* ===== STEP 1: WELCOME ===== */}
        {currentStep === 1 && (
          <div className="space-y-6 my-auto">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Let's get started! 👏</h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1.5">Help us personalize your Igniter experience.</p>
            </div>

            <div className="relative h-56 w-full flex items-center justify-center my-4">
              <div className="absolute w-44 h-44 border-dashed border-2 border-indigo-200 rounded-full" />
              <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 shadow-md flex items-center justify-center z-10">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#6366f1" stroke="#6366f1" strokeWidth="1">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <div className="absolute top-2 left-12 w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                <img src="/builder_lavender.jpg" alt="Builder" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-4 right-12 w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                <img src="/builder_hoodie.jpg" alt="Builder" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-4 left-12 w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                <img src="/builder_blackshirt_guy.jpg" alt="Builder" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-2 right-12 w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                <img src="/builder_bun_girl.jpg" alt="Builder" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button onClick={handleNext} className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer">Get Started</button>
              <button onClick={handleSkip} className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors block mx-auto cursor-pointer">I'll do this later</button>
            </div>
          </div>
        )}


        {/* ===== STEP 2: WHAT BEST DESCRIBES YOU ===== */}
        {currentStep === 2 && (
          <div className="space-y-6 my-auto text-left">
            <div className="text-center">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">What best describes you?</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">This helps us tailor Igniter for you.</p>
            </div>
            <div className="space-y-3.5 pt-2">
              {[
                { key: 'developer', label: "I'm a developer", sub: 'Backend, Frontend, Fullstack', icon: <Code className="w-5 h-5" />, bg: 'bg-indigo-100/60 text-indigo-600' },
                { key: 'other', label: 'I work in another role', sub: 'Designer, PM, Data Analyst, QA,\nProduct Manager and more', icon: <Users className="w-5 h-5" />, bg: 'bg-slate-100 text-slate-600' },
              ].map(opt => (
                <div key={opt.key} onClick={() => setUserType(opt.key)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${userType === opt.key ? 'border-indigo-600 bg-indigo-50/40 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${opt.bg}`}>{opt.icon}</div>
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900">{opt.label}</h3>
                      <p className="text-xs text-slate-500 font-medium mt-0.5 whitespace-pre-line">{opt.sub}</p>
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${userType === opt.key ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'}`}>
                    {userType === opt.key && <CheckCircle2 className="w-4 h-4" />}
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-3 pt-4 text-center">
              <button onClick={handleNext} className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer">Continue</button>
              <button onClick={handleSkip} className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors block mx-auto cursor-pointer">Explore later</button>
            </div>
          </div>
        )}


        {/* ===== STEP 3: PREFERRED ROLE ===== */}
        {currentStep === 3 && (
          <div className="space-y-5 my-auto text-left">
            <div className="text-center">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">What's your preferred role?</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">You can select more than one.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {['Frontend Developer','Backend Developer','Fullstack Developer','Mobile Developer','DevOps Engineer','Machine Learning Engineer'].map(role => {
                const isSelected = selectedRoles.includes(role);
                return (
                  <div key={role} onClick={() => toggleRole(role)}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${isSelected ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`}>
                    <span className="truncate pr-1">{role}</span>
                    <div className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'}`}>
                      {isSelected && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="p-3 rounded-xl border border-slate-200 bg-white flex items-center gap-1.5 text-xs text-slate-400">
              <Edit3 className="w-3.5 h-3.5" /><span>Other role...</span>
            </div>
            <div className="space-y-3 pt-2 text-center">
              <button onClick={handleNext} className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer">Continue</button>
              <button onClick={handleSkip} className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors block mx-auto cursor-pointer">Explore later</button>
            </div>
          </div>
        )}


        {/* ===== STEP 4: EXPERIENCE LEVEL ===== */}
        {currentStep === 4 && (
          <div className="space-y-6 my-auto text-left">
            <div className="text-center">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">What's your experience level?</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">This helps match you with the right opportunities.</p>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { title: 'Beginner', sub: '0 - 1 year', icon: <Sprout className="w-5 h-5 text-emerald-500" /> },
                { title: 'Intermediate', sub: '1 - 3 years', icon: <BarChart3 className="w-5 h-5 text-indigo-500" /> },
                { title: 'Advanced', sub: '3+ years', icon: <Rocket className="w-5 h-5 text-rose-500" /> },
              ].map(lvl => {
                const isSelected = experienceLevel === lvl.title;
                return (
                  <div key={lvl.title} onClick={() => setExperienceLevel(lvl.title)}
                    className={`p-4 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center relative ${isSelected ? 'border-indigo-600 bg-indigo-50/40 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                    {isSelected && <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center"><CheckCircle2 className="w-3 h-3" /></div>}
                    <div className="mb-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100">{lvl.icon}</div>
                    <div className="font-extrabold text-xs text-slate-900">{lvl.title}</div>
                    <div className="text-[10px] text-slate-400 font-medium mt-0.5">{lvl.sub}</div>
                  </div>
                );
              })}
            </div>
            <div className="space-y-3 pt-4 text-center">
              <button onClick={handleNext} className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer">Continue</button>
              <button onClick={handleSkip} className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors block mx-auto cursor-pointer">Explore later</button>
            </div>
          </div>
        )}


        {/* ===== STEP 5: KEY SKILLS ===== */}
        {currentStep === 5 && (
          <div className="space-y-4 my-auto text-left">
            <div className="text-center">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">What are your key skills?</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">Select the skills you are comfortable with.</p>
            </div>

            {/* Search bar */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search skills..."
                value={skillSearch}
                onChange={e => setSkillSearch(e.target.value)}
                className="w-full pl-8 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            {/* Skill pill grid — 3 columns, matching reference */}
            <div className="grid grid-cols-3 gap-2">
              {filteredSkills.map(skill => {
                const isSelected = skills.includes(skill);
                return (
                  <button key={skill} onClick={() => toggleSkill(skill)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'}`}>
                    <span className="truncate">{skill}</span>
                    {isSelected && <X className="w-3 h-3 ml-1 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Add custom skill row */}
            <button
              onClick={() => { const trimmed = customSkill.trim(); if (trimmed && !skills.includes(trimmed)) { setSkills(p => [...p, trimmed]); setCustomSkill(''); } }}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add custom skill</span>
            </button>

            <div className="space-y-3 pt-1 text-center">
              <button onClick={handleNext} className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer">Continue</button>
              <button onClick={handleSkip} className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors block mx-auto cursor-pointer">Explore later</button>
            </div>
          </div>
        )}


        {/* ===== STEP 6: TELL US ABOUT YOURSELF ===== */}
        {currentStep === 6 && (
          <div className="space-y-5 my-auto text-left">
            <div className="text-center">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Tell us about yourself</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">A short bio helps people connect with you.</p>
            </div>

            {/* Bio textarea with character counter at bottom right */}
            <div className="relative">
              <textarea
                value={bio}
                onChange={e => { if (e.target.value.length <= 350) setBio(e.target.value); }}
                placeholder="Write a short bio about yourself..."
                rows={7}
                className="w-full px-4 py-4 bg-white border border-slate-200 rounded-2xl text-sm text-slate-800 leading-relaxed placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
              />
              <span className="absolute bottom-3 right-4 text-[11px] text-slate-400 font-semibold">{bio.length}/350</span>
            </div>

            <div className="space-y-3 pt-2 text-center">
              <button onClick={handleNext} className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer">Continue</button>
              <button onClick={handleSkip} className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors block mx-auto cursor-pointer">Explore later</button>
            </div>
          </div>
        )}


        {/* ===== STEP 7: CONNECT GITHUB ===== */}
        {currentStep === 7 && (
          <div className="space-y-5 my-auto text-left">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Connect your GitHub</h1>
                <FaGithub className="w-6 h-6 text-slate-800 shrink-0" />
              </div>
              <p className="text-xs text-slate-500 font-medium mt-1">Showcase your projects and contributions.</p>
            </div>

            {/* GitHub browser/mockup preview */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden">
              {/* Fake browser bar */}
              <div className="bg-white border-b border-slate-100 px-4 py-2 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <div className="ml-3 flex-1 bg-slate-100 rounded px-3 py-1 text-[10px] text-slate-400 font-mono">github.com/yourprofile</div>
              </div>
              {/* Fake profile preview */}
              <div className="p-5 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-slate-800 border-2 border-slate-200 flex items-center justify-center shrink-0">
                  <FaGithub className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="h-2.5 bg-slate-200 rounded-full w-28" />
                  <div className="h-2 bg-slate-100 rounded-full w-20" />
                  <div className="flex gap-1.5 pt-1">
                    <div className="h-2 bg-indigo-100 rounded-full w-12" />
                    <div className="h-2 bg-indigo-100 rounded-full w-14" />
                  </div>
                </div>
                {/* Contribution graph bars */}
                <div className="flex items-end gap-0.5 h-10">
                  {[3,5,4,8,5,9,6,7,4,9,5,8,6,4,7].map((h, i) => (
                    <div key={i} className="w-1.5 rounded-sm bg-indigo-400/70" style={{ height: `${h * 3}px` }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Feature bullets */}
            <ul className="space-y-2.5 pl-1">
              {['Import your repositories','Display your contributions','Build your developer profile'].map(item => (
                <li key={item} className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                  <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            {/* Dark GitHub CTA button */}
            <button onClick={handleNext}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2.5">
              <FaGithub className="w-5 h-5" />
              <span>Connect GitHub</span>
            </button>

            <button onClick={handleNext} className="text-xs font-semibold text-slate-400 hover:text-indigo-600 transition-colors block mx-auto cursor-pointer">
              I'll do this later
            </button>
          </div>
        )}


        {/* ===== STEP 8: JOIN A SQUAD ===== */}
        {currentStep === 8 && (
          <div className="space-y-4 my-auto text-left">
            <div className="text-center">
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Join a squad</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">Collaborate, learn and build together.</p>
            </div>

            {/* 4 Squad cards */}
            <div className="space-y-2.5">
              {SQUADS.map(squad => {
                const joined = joinedSquads.includes(squad.id);
                return (
                  <div key={squad.id} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-2xl hover:border-indigo-100 transition-all shadow-sm">
                    {/* Icon */}
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-lg shrink-0">
                      {squad.icon}
                    </div>
                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-extrabold text-slate-900 truncate leading-tight">{squad.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">{squad.members} • {squad.tag}</p>
                      {/* Avatar stack */}
                      <div className="flex -space-x-1.5 mt-1.5">
                        {squad.avatars.map((src, i) => (
                          <img key={i} src={src} alt="member" className="w-5 h-5 rounded-full border border-white object-cover" />
                        ))}
                      </div>
                    </div>
                    {/* Request to Join button */}
                    <button onClick={() => toggleSquad(squad.id)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer shrink-0 ${joined ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-400 hover:text-indigo-600'}`}>
                      {joined ? '✓ Joined' : 'Request to Join'}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Finish CTA */}
            <button onClick={() => navigate('/')}
              className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer flex items-center justify-center gap-2">
              <span>Finish &amp; Explore Igniter</span>
              <span>🚀</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
