import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Calendar, Filter, Download, PlayCircle, ExternalLink, GraduationCap, FolderOpen, Video } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { RevisionFile } from '../types';

export const Revisions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'monthly' | 'final'>('monthly');
  const [files, setFiles] = useState<RevisionFile[]>([]);
  
  // Filters
  const [selectedSubject, setSelectedSubject] = useState<string>('الكل');
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');

  useEffect(() => {
    const savedFiles = localStorage.getItem('nokhba_revisions_db');
    if (savedFiles) {
      setFiles(JSON.parse(savedFiles));
    }
  }, []);

  const filteredItems = useMemo(() => {
    return files.filter(item => {
      const matchTab = item.type === activeTab;
      const matchSubject = selectedSubject === 'الكل' || item.subject === selectedSubject;
      const matchYear = selectedYear === 'all' || item.year === selectedYear;
      return matchTab && matchSubject && matchYear;
    });
  }, [files, activeTab, selectedSubject, selectedYear]);

  // Extract unique years for filter
  const availableYears = Array.from(new Set(files.map(f => Number(f.year)))).sort((a: number, b: number) => b - a);

  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="flex-grow container mx-auto px-4 py-12 relative z-10"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
          مكتبة <span className="text-blue-600">المراجعات</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          حمل ملفات المراجعة وشاهد محاضرات الحل والشرح لأهم المواد الدراسية.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-10">
        <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-200 inline-flex">
          <button
            onClick={() => setActiveTab('monthly')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'monthly'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            مراجعات الشهور
          </button>
          <button
            onClick={() => setActiveTab('final')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${
              activeTab === 'final'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            مراجعات ليلة الامتحان
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-8 flex flex-wrap gap-4 items-center justify-between">
         <div className="flex items-center gap-2 text-slate-400 font-medium px-2">
            <Filter size={20} />
            <span>تصفية النتائج:</span>
         </div>
         
         <div className="flex flex-wrap gap-3 flex-grow justify-end">
            <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
                <option value="الكل">كل المواد</option>
                {CATEGORIES.filter(c => c !== 'الكل').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>

            <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
                <option value="all">كل السنوات</option>
                {availableYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                ))}
            </select>
         </div>
      </div>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg transition-all group hover:-translate-y-1"
              >
                <div className={`h-2 ${activeTab === 'monthly' ? 'bg-blue-500' : 'bg-red-500'}`} />
                <div className="p-6">
                  {/* Subject Badge */}
                  <div className="flex justify-between items-start mb-4">
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">
                        {item.subject}
                    </span>
                    <span className="text-slate-400 text-xs flex items-center gap-1">
                        <Calendar size={12} /> {item.uploadDate}
                    </span>
                  </div>

                  {/* Title & Icons */}
                  <div className="mb-6">
                     <div className="flex items-center gap-2 mb-2">
                        {item.videoUrl ? (
                            <div className="p-1.5 bg-red-100 text-red-600 rounded-lg"><Video size={18} /></div>
                        ) : (
                            <div className="p-1.5 bg-blue-100 text-blue-600 rounded-lg"><FileText size={18} /></div>
                        )}
                        <h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">
                            {item.title}
                        </h3>
                     </div>
                     <div className="flex gap-2 text-xs font-semibold text-slate-500">
                         <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded">
                             <GraduationCap size={12} /> {item.year}
                         </span>
                         <span className={`px-2 py-1 rounded ${
                             item.examType === 'Final' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
                         }`}>
                             {item.examType}
                         </span>
                     </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto">
                    {item.fileName && (
                        <button 
                            onClick={() => alert(`سيتم تحميل الملف: ${item.fileName}`)}
                            className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold transition-colors text-sm"
                        >
                            <Download size={16} />
                            تحميل PDF
                        </button>
                    )}
                    {item.videoUrl && (
                        <a 
                            href={item.videoUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold transition-colors text-sm text-white ${
                                item.fileName ? 'bg-red-600 hover:bg-red-700' : 'w-full bg-red-600 hover:bg-red-700'
                            }`}
                        >
                            <PlayCircle size={16} />
                            شاهد الفيديو
                        </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
             <FolderOpen size={40} className="text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">لا توجد مراجعات</h3>
          <p className="text-slate-500">لم يتم العثور على مراجعات تطابق خيارات التصفية الحالية.</p>
          <button 
            onClick={() => {setSelectedSubject('الكل'); setSelectedYear('all');}}
            className="mt-6 text-blue-600 hover:underline font-medium"
          >
            عرض كل المراجعات
          </button>
        </div>
      )}
    </motion.main>
  );
};