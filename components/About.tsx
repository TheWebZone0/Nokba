import React from 'react';
import { motion } from 'framer-motion';
import { Target, Lightbulb, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex-grow container mx-auto px-4 py-12 relative z-10"
    >
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb / Back Button */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors">
            <ArrowRight size={20} />
            <span>العودة للرئيسية</span>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
            عن <span className="text-blue-600">نخبة المدرسين</span>
          </h1>
          <p className="text-lg text-slate-600 leading-loose max-w-2xl mx-auto">
            منصة "نخبة المدرسين" هي مبادرة تعليمية تهدف إلى تنظيم وتسهيل الوصول إلى المحتوى التعليمي المتميز على يوتيوب. نحن نؤمن بأن التعليم الجيد يجب أن يكون متاحاً للجميع، ولذلك قمنا بجمع أفضل المعلمين في مختلف المواد الدراسية في مكان واحد.
          </p>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Mission Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Target size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">رسالتنا</h2>
            <p className="text-slate-600 leading-relaxed">
              توفير دليل شامل وموثوق للطلاب وأولياء الأمور للوصول إلى أفضل المصادر التعليمية المجانية، مما يوفر الوقت والجهد في البحث ويضمن الحصول على شرح عالي الجودة للمناهج الدراسية.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
              <Lightbulb size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">رؤيتنا</h2>
            <p className="text-slate-600 leading-relaxed">
              بناء مجتمع تعليمي رقمي متكامل يدعم الطالب العربي في رحلته الدراسية، ويساهم في رفع مستوى التحصيل العلمي من خلال الاستفادة القصوى من التكنولوجيا والمحتوى الرقمي المفتوح.
            </p>
          </div>
        </div>
      </div>
    </motion.main>
  );
};