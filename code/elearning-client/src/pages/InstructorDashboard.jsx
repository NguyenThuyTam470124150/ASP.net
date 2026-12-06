import React, { useEffect, useState } from 'react';
import { BookPlus, Layers, Users } from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', price: 0, categoryId: '' });
  const [msg, setMsg] = useState('');

  const loadData = () => {
    axiosClient.get('/courses/my-teaching').then(setCourses).catch(() => {});
    axiosClient.get('/categories').then((cats) => {
      setCategories(cats);
      if (cats.length > 0 && !form.categoryId) {
        setForm((prev) => ({ ...prev, categoryId: String(cats[0].id) }));
      }
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post('/courses', {
        title: form.title,
        description: form.description,
        price: Number(form.price),
        categoryId: Number(form.categoryId),
      });
      setForm({ title: '', description: '', price: 0, categoryId: categories[0]?.id ? String(categories[0].id) : '' });
      setMsg('Đã tạo khóa học mới và gửi yêu cầu kiểm duyệt lên Quản trị viên!');
      loadData();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Tạo khóa học thất bại.');
    }
  };

  const handleQuickAddSection = async (courseId) => {
    const title = prompt('Nhập tên chương mới (Section):');
    if (!title?.trim()) return;
    await axiosClient.post(`/courses/${courseId}/sections`, { title: title.trim(), orderIndex: 0 });
    loadData();
  };

  const handleQuickAddLesson = async (sectionId) => {
    const title = prompt('Nhập tiêu đề bài học mới:');
    if (!title?.trim()) return;
    const videoUrl = prompt(
      'Nhập URL Video (MP4 / Cloudinary):',
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
    );
    if (!videoUrl?.trim()) return;
    await axiosClient.post(`/courses/sections/${sectionId}/lessons`, {
      title: title.trim(),
      videoUrl: videoUrl.trim(),
      durationSeconds: 600,
      isPreview: false,
      orderIndex: 0,
    });
    loadData();
  };

  const totalStudents = courses.reduce((acc, c) => acc + c.studentCount, 0);
  const totalRevenue = courses.reduce((acc, c) => acc + c.revenue, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Không gian Giảng viên</h1>
          <p className="text-sm text-slate-500">Biên soạn giáo trình, quản lý khóa học và theo dõi thống kê học viên</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-sm">
            <span className="text-slate-500">Tổng học viên: </span>
            <strong className="text-indigo-700">{totalStudents}</strong>
          </div>
          <div className="px-4 py-2.5 bg-white rounded-xl border border-slate-200 text-sm">
            <span className="text-slate-500">Doanh thu: </span>
            <strong className="text-emerald-700">{Number(totalRevenue).toLocaleString('vi-VN')} đ</strong>
          </div>
        </div>
      </div>

      {msg && <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">{msg}</div>}

      {/* Form tạo khóa học */}
      <form onSubmit={handleCreateCourse} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
          <BookPlus className="w-5 h-5 text-indigo-600" /> Tạo khóa học mới
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Tên khóa học..."
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm md:col-span-2"
          />
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <textarea
            rows={2}
            required
            placeholder="Mô tả chi tiết nội dung khóa học..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm md:col-span-2"
          />
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Học phí (VNĐ, 0 = Miễn phí)</label>
            <input
              type="number"
              min={0}
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>
        <button type="submit" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl">
          Tạo khóa học &amp; Gửi kiểm duyệt
        </button>
      </form>

      {/* Danh sách khóa học */}
      <div className="space-y-4">
        {courses.map((c) => (
          <div key={c.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-lg text-slate-900">{c.title}</h3>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                    c.status === 'Published' ? 'bg-emerald-100 text-emerald-700' :
                    c.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-700'
                  }`}>
                    {c.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {c.categoryName} • {c.lessonCount} bài học • {c.studentCount} học viên • Tiến độ TB: {c.averageProgress}%
                </p>
              </div>
              <button
                onClick={() => handleQuickAddSection(c.id)}
                className="px-3.5 py-1.5 text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg flex items-center gap-1"
              >
                <Layers className="w-4 h-4" /> + Thêm chương
              </button>
            </div>

            {c.sections?.length > 0 && (
              <div className="space-y-2 mt-3">
                {c.sections.map((sec) => (
                  <div key={sec.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-semibold text-sm text-slate-800">{sec.title}</span>
                      <button
                        onClick={() => handleQuickAddLesson(sec.id)}
                        className="text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        + Thêm bài giảng
                      </button>
                    </div>
                    <ul className="text-xs text-slate-600 space-y-1 pl-3">
                      {sec.lessons.map((l) => (
                        <li key={l.id}>• {l.title}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
