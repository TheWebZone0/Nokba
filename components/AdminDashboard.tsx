import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Upload, Trash2, Calendar, BookOpen, AlertCircle, CheckCircle2, Video, GraduationCap, PlayCircle, Link as LinkIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { RevisionFile } from '../types';

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'monthly' | 'final'>('monthly');
  const [files, setFiles] = useState<RevisionFile[]>([]);
  
  // Form States
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(CATEGORIES[1]); // Default to first actual subject
  const [year, setYear] = useState<number>(new Date().getFullYear());
  const [examType, setExamType] = useState('Final');
  const [videoUrl, setVideoUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load files from local storage
  useEffect(() => {
    const savedFiles = localStorage.getItem('nokhba_revisions_db');
    if (savedFiles) {
      setFiles(JSON.parse(savedFiles));
    }
  }, []);

  // Protect route
  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type !== 'application/pdf') {
        alert('الرجاء اختيار ملف PDF فقط');
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validation: Must have title, subject, year, examType AND (File OR Video)
    if (!title || !subject || (!selectedFile && !videoUrl) || !year || !examType) {
        alert('يرجى تعبئة كافة البيانات ورفع ملف أو إضافة رابط فيديو');
        return;
    }

    setIsSubmitting(true);

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newFile: RevisionFile = {
      id: Date.now().toString(),
      title,
      subject,
      year,
      examType,
      fileName: selectedFile?.name,
      fileSize: selectedFile ? (selectedFile.size / 1024 / 1024).toFixed(2) + ' MB' : undefined,
      videoUrl: videoUrl || undefined,
      uploadDate: new Date().toLocaleDateString('ar-EG'),
      type: activeTab
    };

    const updatedFiles = [...files, newFile];
    setFiles(updatedFiles);
    localStorage.setItem('nokhba_revisions_db', JSON.stringify(updatedFiles));

    // Reset Form
    setTitle('');
    setSelectedFile(null);
    setVideoUrl('');
    setYear(new Date().getFullYear());
    setExamType('Final');
    setIsSubmitting(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المحتوى؟')) {
      const updatedFiles = files.filter(f => f.id !== id);
      setFiles(updatedFiles);
      localStorage.setItem('nokhba_revisions_db', JSON.stringify(updatedFiles));
    }
  };

  const filteredFiles = files.filter(f => f.type === activeTab);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden min-h-[600px]">
        
        {/* Header */}
        <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">لوحة تحكم المدير</h1>
            <p className="text-slate-400">أهلاً بك، {user.name} | إدارة ملفات ومحاضرات المراجعة</p>
          </div>
          <div className="bg-white/10 p-3 rounded-full">
            <BookOpen size={32} />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('monthly')}
            className={`flex-1 py-6 text-lg font-bold transition-all ${
              activeTab === 'monthly'
                ? 'bg-blue-50 text-blue-600 border-b-4 border-blue-600'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            مراجعات الشهور
          </button>
          <button
            onClick={() => setActiveTab('final')}
            className={`flex-1 py-6 text-lg font-bold transition-all ${
              activeTab === 'final'
                ? 'bg-red-50 text-red-600 border-b-4 border-red-600'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            مراجعات ليلة الامتحان
          </button>
        </div>

        <div className="p-8 grid lg:grid-cols-3 gap-8">
          
          {/* Upload Form Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 sticky top-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Upload size={20} className="text-blue-600" />
                إضافة محتوى جديد
              </h3>
              
              <form onSubmit={handleUpload} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">عنوان المراجعة</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                    placeholder="مثال: مراجعة شهر أكتوبر - نحو"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                   <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">السنة الدراسية</label>
                    <input
                      type="number"
                      value={year}
                      onChange={(e) => setYear(parseInt(e.target.value))}
                      className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-center"
                      min="2020"
                      max="2030"
                      required
                    />
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">نوع الامتحان</label>
                    <select
                      value={examType}
                      onChange={(e) => setExamType(e.target.value)}
                      className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                    >
                      <option value="Midterm">Midterm</option>
                      <option value="Final">Final</option>
                      <option value="Mock">Mock</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">المادة</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    {CATEGORIES.filter(c => c !== 'الكل').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Video Link Input */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">رابط الفيديو (يوتيوب)</label>
                  <div className="relative">
                     <div className="absolute top-1/2 -translate-y-1/2 right-3 text-slate-400">
                        <LinkIcon size={18} />
                     </div>
                     <input
                        type="url"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        className="w-full p-3 pr-10 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white text-sm"
                        placeholder="https://youtube.com/..."
                     />
                  </div>
                </div>

                {/* PDF File Input */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">ملف PDF (اختياري)</label>
                  <div className="relative">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className={`w-full p-4 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors ${
                        selectedFile ? 'border-green-500 bg-green-50' : 'border-slate-300 hover:border-blue-500 hover:bg-blue-50'
                      }`}
                    >
                      {selectedFile ? (
                        <>
                          <CheckCircle2 className="text-green-600 mb-2" size={24} />
                          <span className="text-sm font-medium text-green-700 text-center truncate w-full px-2">
                            {selectedFile.name}
                          </span>
                        </>
                      ) : (
                        <>
                          <FileText className="text-slate-400 mb-2" size={24} />
                          <span className="text-sm text-slate-500">اختر ملف PDF</span>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || (!selectedFile && !videoUrl)}
                  className={`w-full py-3 rounded-xl font-bold text-white transition-all shadow-lg ${
                    activeTab === 'monthly' ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-200' : 'bg-red-600 hover:bg-red-700 shadow-red-200'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? 'جاري الحفظ...' : 'حفظ المحتوى'}
                </button>
              </form>
            </div>
          </div>

          {/* Files List */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
               {activeTab === 'monthly' ? 'قائمة مراجعات الشهور' : 'قائمة مراجعات ليلة الامتحان'}
               <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full">{filteredFiles.length}</span>
            </h3>

            {filteredFiles.length > 0 ? (
              <div className="space-y-4">
                <AnimatePresence>
                  {filteredFiles.map((file) => (
                    <motion.div
                      key={file.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
                    >
                      <div className="flex items-start gap-4 w-full">
                        <div className={`p-3 rounded-lg flex-shrink-0 ${activeTab === 'monthly' ? 'bg-blue-100 text-blue-600' : 'bg-red-100 text-red-600'}`}>
                          {file.videoUrl && !file.fileName ? <Video size={24} /> : <FileText size={24} />}
                        </div>
                        <div className="flex-grow">
                          <h4 className="font-bold text-slate-800 text-lg line-clamp-1">{file.title}</h4>
                          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 mt-2">
                            <span className="bg-slate-100 px-2 py-1 rounded-md text-xs font-semibold">{file.subject}</span>
                            <span className="bg-slate-100 px-2 py-1 rounded-md text-xs flex items-center gap-1">
                               <GraduationCap size={12} />
                               {file.year}
                            </span>
                            <span className={`px-2 py-1 rounded-md text-xs font-semibold ${
                                file.examType === 'Midterm' ? 'bg-orange-100 text-orange-700' : 
                                file.examType === 'Final' ? 'bg-red-100 text-red-700' : 'bg-purple-100 text-purple-700'
                            }`}>
                               {file.examType}
                            </span>
                            <span className="flex items-center gap-1 text-slate-400 text-xs whitespace-nowrap"><Calendar size={12} /> {file.uploadDate}</span>
                          </div>
                          
                          <div className="flex gap-2 mt-2">
                            {file.fileName && (
                                <span className="text-xs flex items-center gap-1 text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                                    <FileText size={10} /> PDF ({file.fileSize})
                                </span>
                            )}
                            {file.videoUrl && (
                                <span className="text-xs flex items-center gap-1 text-red-600 bg-red-50 px-2 py-1 rounded border border-red-100">
                                    <PlayCircle size={10} /> فيديو
                                </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDelete(file.id)}
                        className="p-2 self-end sm:self-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                        title="حذف المحتوى"
                      >
                        <Trash2 size={20} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                <AlertCircle size={48} className="mb-4 opacity-50" />
                <p className="text-lg font-medium">لا يوجد محتوى مضاف حالياً</p>
                <p className="text-sm">استخدم النموذج لإضافة ملفات ومحاضرات</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};