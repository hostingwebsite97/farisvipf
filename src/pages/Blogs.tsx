import React, { useState, useEffect } from 'react';
import Seo from '../components/Seo';
import { useTranslation } from 'react-i18next';
import { INITIAL_BLOGS } from '../data/initialBlogs';
import { BlogPost } from '../types/blog';
import { Calendar, User, ArrowRight, ArrowLeft, BookOpen, Sparkles, Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function Blogs() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Database-backed blogs: same content in every browser/device.
    fetch('/api/blogs')
      .then(r => r.json())
      .then(data => setBlogs(Array.isArray(data) && data.length ? data : INITIAL_BLOGS))
      .catch(() => setBlogs(INITIAL_BLOGS));
  }, []);

  const filteredBlogs = blogs.filter(b => {
    const q = searchQuery.toLowerCase();
    const title = (isAr ? b.titleAr : b.titleEn).toLowerCase();
    const excerpt = (isAr ? b.excerptAr : b.excerptEn).toLowerCase();
    return title.includes(q) || excerpt.includes(q) || b.category.toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <Seo title="Umrah Transport Guides & Travel Tips | Faris VIP Blog" description="Guides for Umrah travellers: Jeddah Airport transfers, Makkah to Madinah by car, Ziyarat places, Taif and Badr trips, and choosing the right VIP vehicle." path="/blogs" />
      <div className="max-w-6xl mx-auto">
        {selectedBlog ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="relative h-72 sm:h-96 w-full">
              <img src={selectedBlog.image} alt={isAr ? selectedBlog.titleAr : selectedBlog.titleEn} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6 sm:p-10">
                <div>
                  <span className="px-3 py-1 bg-[var(--color-luxury-gold)] text-slate-955 text-xs font-bold rounded-full mb-3 inline-block">
                    {selectedBlog.category}
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                    {isAr ? selectedBlog.titleAr : selectedBlog.titleEn}
                  </h1>
                  <div className="flex items-center gap-4 text-slate-300 text-xs sm:text-sm mt-3">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {selectedBlog.date}</span>
                    <span className="flex items-center gap-1"><User size={14} /> {selectedBlog.author}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 sm:p-10">
              <button
                onClick={() => setSelectedBlog(null)}
                className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-[var(--color-saudi-green)] bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                {isAr ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
                <span>{isAr ? 'العودة إلى المقالات' : 'Back to Articles'}</span>
              </button>
              <div className="prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
                <p className="font-semibold text-lg text-slate-900 border-l-4 border-[var(--color-luxury-gold)] pl-4">
                  {isAr ? selectedBlog.excerptAr : selectedBlog.excerptEn}
                </p>
                <p className="whitespace-pre-wrap">
                  {isAr ? selectedBlog.contentAr : selectedBlog.contentEn}
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/60 text-[var(--color-saudi-green)] text-xs font-bold mb-3">
                <Sparkles size={14} />
                <span>{isAr ? 'مدونة فارس VIP' : 'Faris VIP Blog'}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {isAr ? 'أحدث المقالات وإرشادات السفر' : 'Latest Articles & Travel Guides'}
              </h1>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                {isAr ? 'تعرف على أفضل النصائح لرحلات العمرة، التنقل بين المدن، واستئجار السيارات الفاخرة.' : 'Discover expert tips for Umrah journeys, intercity travel, and luxury chauffeur services.'}
              </p>

              <div className="mt-6 relative max-w-md mx-auto">
                <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isAr ? 'ابحث في المقالات...' : 'Search articles...'}
                  className="w-full bg-white border border-slate-200 rounded-2xl py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)] shadow-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredBlogs.map((blog) => (
                <motion.div
                  key={blog.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedBlog(blog)}
                  className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-slate-100 cursor-pointer flex flex-col"
                >
                  <div className="h-52 w-full overflow-hidden relative">
                    <img src={blog.image} alt={isAr ? blog.titleAr : blog.titleEn} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md text-[var(--color-saudi-green)] text-xs font-extrabold rounded-full shadow">
                      {blog.category}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-slate-400 text-xs mb-2">
                        <span className="flex items-center gap-1"><Calendar size={13} /> {blog.date}</span>
                        <span>•</span>
                        <span>{blog.author}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[var(--color-saudi-green)] transition-colors leading-snug">
                        {isAr ? blog.titleAr : blog.titleEn}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-2">
                        {isAr ? blog.excerptAr : blog.excerptEn}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[var(--color-saudi-green)]">
                      <span className="flex items-center gap-1">
                        <BookOpen size={14} />
                        {isAr ? 'قراءة المقال' : 'Read Article'}
                      </span>
                      {isAr ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
