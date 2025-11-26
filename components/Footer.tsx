import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Mail, Send, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    // Check local storage on mount
    const savedSubscription = localStorage.getItem('nokhba_newsletter_subscribed');
    if (savedSubscription === 'true') {
      setIsSubscribed(true);
    }
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      // Save to local storage
      localStorage.setItem('nokhba_newsletter_subscribed', 'true');
      localStorage.setItem('nokhba_newsletter_email', email);
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        
        {/* Newsletter Section */}
        <div className="bg-slate-900 rounded-2xl p-6 md:p-10 mb-12 text-white shadow-xl shadow-slate-200 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/20 rounded-full translate-y-1/3 -translate-x-1/3 pointer-events-none blur-2xl"></div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-right">
                <div className="max-w-xl">
                    <div className="flex items-center justify-center lg:justify-start gap-3 mb-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg">
                            <Mail size={24} className="text-blue-400" />
                        </div>
                        <h3 className="text-2xl font-bold">اشترك في النشرة البريدية</h3>
                    </div>
                    <p className="text-slate-300 text-lg">كن أول من يعلم عن المدرسين الجدد والتحديثات الهامة للمنصة. لا نرسل رسائل مزعجة.</p>
                </div>

                <div className="w-full lg:w-auto min-w-[300px] max-w-md">
                    <AnimatePresence mode="wait">
                        {isSubscribed ? (
                            <motion.div 
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex items-center justify-center gap-3 text-green-400"
                            >
                                 <CheckCircle2 size={24} />
                                 <span className="font-semibold">تم الاشتراك بنجاح! شكراً لك.</span>
                            </motion.div>
                        ) : (
                            <motion.form 
                                key="form"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onSubmit={handleSubscribe} 
                                className="flex flex-col sm:flex-row gap-3"
                            >
                                <input 
                                    type="email" 
                                    placeholder="عنوان البريد الإلكتروني" 
                                    className="w-full px-5 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white/20 transition-all"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <button 
                                    type="submit"
                                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 whitespace-nowrap hover:scale-105 active:scale-95"
                                >
                                    <span>اشتراك</span>
                                    <Send size={18} className="rotate-180" />
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>

        {/* Existing Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-slate-100 pt-8">
          
          {/* Links Section */}
          <div className="flex gap-6 text-sm font-medium">
             <Link to="/" className="text-slate-600 hover:text-blue-600 transition-colors">الرئيسية</Link>
             <Link to="/about" className="text-slate-600 hover:text-blue-600 transition-colors">من نحن</Link>
          </div>

          {/* Credits Section */}
          <div className="flex items-center gap-2 text-slate-600">
            <span>تم التصميم والتطوير بواسطة</span>
            <span className="font-bold text-slate-900">Adham Ahmed</span>
            <Heart size={16} className="text-red-500 fill-red-500" />
          </div>
          
          {/* Contact Section */}
          <a 
            href="https://wa.me/201091569465"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-green-50 text-green-700 px-5 py-2.5 rounded-full hover:bg-green-100 transition-colors border border-green-100"
          >
            <MessageCircle size={18} />
            <span dir="ltr" className="font-semibold">WhatsApp: 01091569465</span>
          </a>
        </div>
        
        <div className="text-center mt-8 space-y-2">
          <p className="text-xs text-slate-400">© {new Date().getFullYear()} نخبة المدرسين. جميع الحقوق محفوظة.</p>
          <p className="text-sm font-bold text-slate-600">اللهم صل وسلم وبارك على سيدنا محمد</p>
        </div>
      </div>
    </footer>
  );
};