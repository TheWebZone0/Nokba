import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, LogIn, LogOut, User, LayoutDashboard, ShieldCheck, BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AuthModal } from './AuthModal';
import { AnimatePresence, motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-blue-600 rounded-lg text-white shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
                <GraduationCap size={24} />
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">
                نخبة <span className="text-blue-600">المدرسين</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link 
                to="/" 
                className={`transition-colors hover:text-blue-600 ${isActive('/') ? 'text-blue-600 font-bold' : 'text-slate-600'}`}
              >
                الرئيسية
              </Link>
              <Link 
                to="/revisions" 
                className={`flex items-center gap-1 transition-colors hover:text-blue-600 ${isActive('/revisions') ? 'text-blue-600 font-bold' : 'text-slate-600'}`}
              >
                المراجعات
              </Link>
              <Link 
                to="/about" 
                className={`transition-colors hover:text-blue-600 ${isActive('/about') ? 'text-blue-600 font-bold' : 'text-slate-600'}`}
              >
                من نحن
              </Link>
              {user?.isAdmin && (
                <Link 
                  to="/admin" 
                  className={`flex items-center gap-1 px-3 py-1 rounded-full transition-colors ${
                    isActive('/admin') 
                      ? 'bg-slate-900 text-white shadow-md' 
                      : 'text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <ShieldCheck size={16} />
                  <span>لوحة المدير</span>
                </Link>
              )}
            </div>

            {/* Auth Section */}
            <div className="flex items-center gap-4">
              {user ? (
                <div className="relative">
                  <button 
                    onClick={() => setShowDropdown(!showDropdown)}
                    className={`flex items-center gap-3 pl-2 pr-4 py-1.5 border rounded-full transition-colors ${
                      user.isAdmin 
                        ? 'bg-slate-900 border-slate-800 text-white hover:bg-slate-800' 
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`font-semibold text-sm hidden sm:block ${user.isAdmin ? 'text-white' : 'text-slate-700'}`}>
                      {user.name}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      user.isAdmin ? 'bg-white text-slate-900' : 'bg-blue-100 text-blue-600'
                    }`}>
                      <User size={18} />
                    </div>
                  </button>

                  <AnimatePresence>
                    {showDropdown && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setShowDropdown(false)} />
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 z-20 overflow-hidden"
                        >
                          <div className="px-4 py-3 border-b border-slate-50">
                             <p className="text-xs text-slate-500">مسجل باسم</p>
                             <p className="text-sm font-bold text-slate-800 truncate">{user.email}</p>
                             {user.isAdmin && (
                               <span className="inline-block mt-1 text-[10px] bg-slate-900 text-white px-2 py-0.5 rounded">حساب مسؤول</span>
                             )}
                          </div>
                          
                          {user.isAdmin && (
                             <Link 
                               to="/admin"
                               onClick={() => setShowDropdown(false)}
                               className="w-full text-right px-4 py-3 text-slate-700 hover:bg-slate-50 transition-colors text-sm font-medium flex items-center gap-2"
                             >
                               <LayoutDashboard size={16} />
                               لوحة التحكم
                             </Link>
                          )}

                          <button 
                            onClick={() => {
                              logout();
                              setShowDropdown(false);
                            }}
                            className="w-full text-right px-4 py-3 text-red-600 hover:bg-red-50 transition-colors text-sm font-medium flex items-center gap-2"
                          >
                            <LogOut size={16} />
                            تسجيل الخروج
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all hover:shadow-lg shadow-slate-300"
                >
                  <LogIn size={18} />
                  <span>دخول / تسجيل</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      <AnimatePresence>
        {isAuthModalOpen && (
          <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
};