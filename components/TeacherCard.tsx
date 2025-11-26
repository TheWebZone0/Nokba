import React from 'react';
import { ExternalLink, Youtube, CheckCircle2, Play } from 'lucide-react';
import { Teacher } from '../types';
import { motion } from 'framer-motion';

interface TeacherCardProps {
  teacher: Teacher;
  index: number;
}

export const TeacherCard: React.FC<TeacherCardProps> = ({ teacher, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col items-center p-6 text-center"
    >
      {/* Decorative gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Avatar Container */}
      <div className="relative z-10 w-32 h-32 mb-6">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-blue-600 rounded-full opacity-0 group-hover:opacity-10 group-hover:scale-110 transition-all duration-500" />
        
        {/* Main Image */}
        <img
          src={teacher.avatarUrl}
          alt={teacher.name}
          className="w-full h-full object-cover rounded-full ring-4 ring-white shadow-lg group-hover:ring-blue-100 transition-all duration-300"
        />

        {/* YouTube Icon (Top Right) */}
        <div className="absolute top-1 right-1 bg-white p-1.5 rounded-full shadow-md z-20 text-[#FF0000] border border-slate-50 group-hover:scale-110 transition-transform duration-300">
           <Youtube size={18} fill="currentColor" />
        </div>

        {/* Verification Badge (Top Left) */}
        <div className="absolute top-1 left-1 bg-blue-500 text-white p-1.5 rounded-full border-2 border-white shadow-sm z-20 flex items-center justify-center" title="مدرس موثوق">
           <CheckCircle2 size={14} strokeWidth={3} />
        </div>

        {/* Subject Overlay Badge (Bottom Center) */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white border border-slate-100 shadow-lg shadow-slate-200/50 px-4 py-1.5 rounded-full z-30 whitespace-nowrap min-w-[100px] flex justify-center">
            <span className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
               {teacher.subject}
            </span>
        </div>
      </div>

      {/* Text Content */}
      <div className="relative z-10 flex flex-col items-center w-full mt-2">
        <h3 className="text-xl font-bold text-slate-800 mb-6 group-hover:text-blue-700 transition-colors">
          {teacher.name}
        </h3>
        
        {/* Enhanced Action Button */}
        <a
          href={teacher.channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full group/btn relative flex items-center justify-between bg-slate-900 hover:bg-[#FF0000] text-white p-1.5 rounded-2xl transition-all duration-300 shadow-lg shadow-slate-200 hover:shadow-red-200 overflow-hidden"
        >
           {/* Text Part */}
           <span className="flex-1 text-center font-bold text-sm md:text-base py-2 pl-2">
             دخول القناة
           </span>

           {/* Icon Part */}
           <div className="flex items-center gap-2 bg-white/10 group-hover/btn:bg-white/20 px-3 py-2 rounded-xl transition-colors backdrop-blur-sm">
             <Play size={18} fill="currentColor" className="opacity-90" />
           </div>
        </a>
      </div>
    </motion.div>
  );
};
