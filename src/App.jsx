import React, { lazy, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CursorGlow from './components/CursorGlow';

const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#121316] text-[#F0F1F3] relative">
        <CursorGlow />
        <Navbar />
        <main className="flex-1 pt-16">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center text-xs font-mono text-[#8A919E]">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}
