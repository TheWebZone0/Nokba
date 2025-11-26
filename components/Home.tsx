import React, { useState, useMemo } from 'react';
import { FilterBar } from './FilterBar';
import { TeacherCard } from './TeacherCard';
import { TEACHERS_DATA } from '../constants';
import { SubjectCategory } from '../types';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SubjectCategory>(SubjectCategory.ALL);

  // Filter Logic
  const filteredTeachers = useMemo(() => {
    return TEACHERS_DATA.filter((teacher) => {
      const matchesSearch =
        teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        teacher.subject.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === SubjectCategory.ALL || teacher.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="flex-grow container mx-auto px-4 py-12 relative z-10"
    >
      {/* Header / Hero Section */}
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          اكتشف أفضل <span className="text-blue-600">المعلمين</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          دليلك الشامل لأفضل القنوات التعليمية على يوتيوب.
          <br className="hidden md:block" />
          نجمع لك أفضل المعلمين في مكان واحد لضمان تفوقك الدراسي.
        </p>
      </div>

      {/* Filters */}
      <FilterBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Results Grid */}
      {filteredTeachers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredTeachers.map((teacher, index) => (
            <TeacherCard key={teacher.id} teacher={teacher} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <p className="text-xl text-slate-500 font-medium">عذراً، لم يتم العثور على مدرسين مطابقين لبحثك.</p>
          <button 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory(SubjectCategory.ALL);
            }}
            className="mt-4 text-blue-600 hover:underline"
          >
            عرض كل المدرسين
          </button>
        </div>
      )}
    </motion.main>
  );
};