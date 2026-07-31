import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ProjectsPage from './pages/ProjectsPage';
import BuilderCirclesPage from './pages/BuilderCirclesPage';
import HackathonsPage from './pages/HackathonsPage';
import JobsPage from './pages/JobsPage';
import CompaniesPage from './pages/CompaniesPage';
import ResourcesPage from './pages/ResourcesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OnboardingPage from './pages/OnboardingPage';

// Pages that should NOT show the Header/Footer (full-screen standalone flows)
const STANDALONE_ROUTES = ['/login', '/register', '/onboarding'];

function AppLayout() {
  const location = useLocation();
  const isStandalone = STANDALONE_ROUTES.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      
      {/* Navigation Header — hidden on standalone pages */}
      {!isStandalone && <Header />}
      
      {/* Main Content Area */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/builder-circles" element={<BuilderCirclesPage />} />
          <Route path="/hackathons" element={<HackathonsPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
        </Routes>
      </main>
      
      {/* Footer — hidden on standalone pages */}
      {!isStandalone && <Footer />}
      
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
