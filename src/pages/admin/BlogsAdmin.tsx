import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BlogPost } from '../../types/blog';
import { INITIAL_BLOGS } from '../../data/initialBlogs';
import { Plus, Trash2, Edit3, GripVertical, Save, X, Image as ImageIcon } from 'lucide-react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableBlogItem({ blog, onEdit, onDelete, isAr }: { blog: BlogPost; onEdit: () => void; onDelete: () => void; isAr: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: blog.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button {...attributes} {...listeners} className="text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing p-1">
          <GripVertical size={20} />
        </button>
        <img src={blog.image} alt={blog.titleEn} className="w-14 h-14 rounded-xl object-cover shrink-0" />
        <div>
          <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{isAr ? blog.titleAr : blog.titleEn}</h4>
          <span className="text-[11px] px-2 py-0.5 bg-emerald-50 text-[var(--color-saudi-green)] font-semibold rounded-md">{blog.category}</span>
          <span className="text-xs text-slate-400 ml-2">{blog.date}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onEdit} className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer">
          <Edit3 size={16} />
        </button>
        <button onClick={onDelete} className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition-colors cursor-pointer">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

export default function BlogsAdmin() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPost> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  useEffect(() => {
    fetch('/api/blogs')
      .then(r => r.json())
      .then(data => setBlogs(Array.isArray(data) && data.length ? data : INITIAL_BLOGS))
      .catch(() => setBlogs(INITIAL_BLOGS));
  }, []);

  const saveBlogs = (updated: BlogPost[]) => {
    setBlogs(updated);
    // Save to server database so all browsers/devices stay in sync.
    fetch('/api/admin/blogs', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` },
      body: JSON.stringify({ blogs: updated })
    }).catch(() => {});
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = blogs.findIndex(b => b.id === active.id);
      const newIndex = blogs.findIndex(b => b.id === over.id);
      const newBlogs = arrayMove(blogs, oldIndex, newIndex).map((b, idx) => ({ ...b, order: idx + 1 }));
      saveBlogs(newBlogs);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;

    if (editingBlog.id) {
      const updated = blogs.map(b => b.id === editingBlog.id ? (editingBlog as BlogPost) : b);
      saveBlogs(updated);
    } else {
      const newPost: BlogPost = {
        id: 'blog-' + Date.now(),
        titleEn: editingBlog.titleEn || '',
        titleAr: editingBlog.titleAr || '',
        excerptEn: editingBlog.excerptEn || '',
        excerptAr: editingBlog.excerptAr || '',
        contentEn: editingBlog.contentEn || '',
        contentAr: editingBlog.contentAr || '',
        image: editingBlog.image || 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
        category: editingBlog.category || 'Umrah Guide',
        date: new Date().toISOString().split('T')[0],
        author: editingBlog.author || 'Faris VIP Team',
        order: blogs.length + 1
      };
      saveBlogs([...blogs, newPost]);
    }
    setIsModalOpen(false);
    setEditingBlog(null);
  };

  const handleDelete = (id: string) => {
    if (confirm(isAr ? 'هل أنت متأكد من حذف هذا المقال؟' : 'Are you sure you want to delete this article?')) {
      saveBlogs(blogs.filter(b => b.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{isAr ? 'إدارة المقالات والمدونة' : 'Manage Blogs & Articles'}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{isAr ? 'إضافة، تعديل، حذف وترتيب المقالات بالسحب والإفلات' : 'Add, edit, delete, and drag-and-drop reorder articles'}</p>
        </div>
        <button
          onClick={() => { setEditingBlog({ category: 'Umrah Guide', author: 'Faris VIP Team' }); setIsModalOpen(true); }}
          className="px-4 py-2.5 bg-[var(--color-saudi-green)] hover:bg-[var(--color-saudi-emerald)] text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer"
        >
          <Plus size={16} />
          <span>{isAr ? 'مقال جديد' : 'New Article'}</span>
        </button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={blogs.map(b => b.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {blogs.map(blog => (
              <SortableBlogItem
                key={blog.id}
                blog={blog}
                isAr={isAr}
                onEdit={() => { setEditingBlog(blog); setIsModalOpen(true); }}
                onDelete={() => handleDelete(blog.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl my-8">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
              <h3 className="text-lg font-bold text-slate-900">
                {editingBlog?.id ? (isAr ? 'تعديل المقال' : 'Edit Article') : (isAr ? 'إضافة مقال جديد' : 'Add New Article')}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg"><X size={20} /></button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Title (English)</label>
                  <input
                    type="text"
                    required
                    value={editingBlog?.titleEn || ''}
                    onChange={e => setEditingBlog({ ...editingBlog, titleEn: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">العنوان (عربي)</label>
                  <input
                    type="text"
                    required
                    value={editingBlog?.titleAr || ''}
                    onChange={e => setEditingBlog({ ...editingBlog, titleAr: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)] text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Category / التصنيف</label>
                  <input
                    type="text"
                    required
                    value={editingBlog?.category || ''}
                    onChange={e => setEditingBlog({ ...editingBlog, category: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Image URL / رابط الصورة</label>
                  <input
                    type="text"
                    required
                    value={editingBlog?.image || ''}
                    onChange={e => setEditingBlog({ ...editingBlog, image: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Excerpt (English)</label>
                  <textarea
                    rows={2}
                    value={editingBlog?.excerptEn || ''}
                    onChange={e => setEditingBlog({ ...editingBlog, excerptEn: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">المقتطف (عربي)</label>
                  <textarea
                    rows={2}
                    value={editingBlog?.excerptAr || ''}
                    onChange={e => setEditingBlog({ ...editingBlog, excerptAr: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)] text-right"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Full Content (English)</label>
                  <textarea
                    rows={4}
                    value={editingBlog?.contentEn || ''}
                    onChange={e => setEditingBlog({ ...editingBlog, contentEn: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">المحتوى الكامل (عربي)</label>
                  <textarea
                    rows={4}
                    value={editingBlog?.contentAr || ''}
                    onChange={e => setEditingBlog({ ...editingBlog, contentAr: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[var(--color-saudi-green)] text-right"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[var(--color-saudi-green)] hover:bg-[var(--color-saudi-emerald)] text-white rounded-xl text-xs font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <Save size={16} />
                  <span>{isAr ? 'حفظ المقال' : 'Save Article'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
