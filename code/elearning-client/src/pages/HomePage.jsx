import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, Star, Users } from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [coursesData, setCoursesData] = useState({ items: [], page: 1, totalPages: 1, totalCount: 0 });
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceFilter, setPriceFilter] = useState('all'); // all | free | paid
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient.get('/categories').then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page, pageSize: 6 };
    if (keyword.trim()) params.keyword = keyword.trim();
    if (selectedCategory) params.categoryId = selectedCategory;
    if (priceFilter === 'free') params.isFree = true;
    if (priceFilter === 'paid') params.isFree = false;

    axiosClient
      .get('/courses', { params })
      .then((res) => setCoursesData(res))
      .catch(() => setCoursesData({ items: [], page: 1, totalPages: 1, totalCount: 0 }))
      .finally(() => setLoading(false));
  }, [keyword, selectedCategory, priceFilter, page]);

  const formatPrice = (price) =>
    price === 0 ? 'Miễn phí' : `${Number(price).toLocaleString('vi-VN')} đ`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-600 text-white p-8 sm:p-10 mb-8 shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          Nền tảng Học tập Trực tuyến Thế hệ Mới
        </h1>
        <p className="text-indigo-100 max-w-2xl text-base sm:text-lg mb-6">
          Học mọi lúc mọi nơi với hệ thống bài giảng Video chất lượng cao, theo dõi tiến độ tự động,
          kiểm tra trắc nghiệm tính giờ và tương tác Q&amp;A trực tiếp cùng giảng viên.
        </p>
        <div className="relative max-w-xl">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => {
              setKeyword(e.target.value);
              setPage(1);
            }}
            placeholder="Tìm kiếm khóa học (ASP.NET Core, ReactJS, SQL Server...)"
            className="w-full pl-11 pr-4 py-2.5 rounded-xl text-slate-900 bg-white shadow focus:outline-none focus:ring-2 focus:ring-cyan-300"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => { setSelectedCategory(''); setPage(1); }}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
              selectedCategory === ''
                ? 'bg-indigo-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Tất cả danh mục
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setSelectedCategory(String(cat.id)); setPage(1); }}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
                selectedCategory === String(cat.id)
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat.name} ({cat.courseCount})
            </button>
          ))}
        </div>

        <select
          value={priceFilter}
          onChange={(e) => { setPriceFilter(e.target.value); setPage(1); }}
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700"
        >
          <option value="all">Tất cả mức giá</option>
          <option value="free">Khóa học miễn phí</option>
          <option value="paid">Khóa học trả phí</option>
        </select>
      </div>

      {/* Course Grid */}
      {loading ? (
        <div className="py-16 text-center text-slate-500">Đang tải danh sách khóa học...</div>
      ) : coursesData.items.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-slate-200 text-slate-500">
          Không tìm thấy khóa học phù hợp với bộ lọc hiện tại.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coursesData.items.map((course) => (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <div className="relative h-44 bg-slate-200 overflow-hidden">
                <img
                  src={course.thumbnailUrl}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold bg-white/95 text-indigo-700 rounded-md shadow">
                  {course.categoryName}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h2 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 line-clamp-2 mb-1.5">
                  {course.title}
                </h2>
                <p className="text-sm text-slate-500 mb-3">GV: {course.instructorName}</p>
                <div className="flex items-center gap-4 text-xs text-slate-600 mb-4">
                  <span className="flex items-center gap-1 text-amber-500 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {course.averageRating} ({course.reviewCount})
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> {course.lessonCount} bài học
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {course.studentCount} HV
                  </span>
                </div>
                <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    {course.discountPrice ? (
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-extrabold text-indigo-600">
                          {formatPrice(course.discountPrice)}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          {formatPrice(course.price)}
                        </span>
                      </div>
                    ) : (
                      <span className={`text-lg font-extrabold ${course.price === 0 ? 'text-emerald-600' : 'text-indigo-600'}`}>
                        {formatPrice(course.price)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition">
                    Xem chi tiết →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      {coursesData.totalPages > 1 && (
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: coursesData.totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-9 h-9 rounded-lg text-sm font-semibold ${
                p === page ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
