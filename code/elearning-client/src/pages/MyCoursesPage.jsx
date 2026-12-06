import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function MyCoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient
      .get('/enrollments/my-courses')
      .then(setCourses)
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-12 text-center text-slate-500">Đang tải khóa học của bạn...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-extrabold text-slate-900 mb-6">Khóa học của tôi</h1>
      {courses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <p className="text-slate-600 mb-4">Bạn chưa ghi danh khóa học nào.</p>
          <Link to="/" className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg">
            Khám phá khóa học
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
              <img src={item.thumbnailUrl} alt={item.title} className="h-40 w-full object-cover" />
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-xs font-semibold text-indigo-600 mb-1">{item.categoryName}</span>
                <h2 className="font-bold text-slate-900 line-clamp-2 mb-1">{item.title}</h2>
                <p className="text-xs text-slate-500 mb-4">GV: {item.instructorName}</p>
                <div className="mb-4">
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Tiến độ hoàn thành</span>
                    <span className="text-indigo-600">{item.progressPercent}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all"
                      style={{ width: `${item.progressPercent}%` }}
                    />
                  </div>
                </div>
                <Link
                  to={`/learn/${item.courseId}`}
                  className="mt-auto w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2"
                >
                  <PlayCircle className="w-4 h-4" /> Tiếp tục học
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
