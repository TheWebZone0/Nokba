import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Home } from './components/Home';
import { About } from './components/About';
import { AdminDashboard } from './components/AdminDashboard';
import { Revisions } from './components/Revisions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AuthProvider } from './context/AuthContext';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-slate-50 relative font-sans">
          {/* Decorative Background Elements - Persistent across routes */}
          <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50" />
            <div className="absolute top-40 -left-20 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-50" />
          </div>

          <Navbar />

          {/* Routes Configuration */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/revisions" element={<Revisions />} />
            <Route path="/about" element={<About />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>

          {/* Global Footer */}
          <Footer />
        </div>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;