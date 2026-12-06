import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  CreditCard,
  Layers,
  MessageSquare,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function LandingPage() {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [totalCourses, setTotalCourses] = useState(12);

  useEffect(() => {
    axiosClient
      .get('/courses', { params: { page: 1, pageSize: 3 } })
      .then((res) => {
        setFeaturedCourses(res.items || []);
        if (res.totalCount) setTotalCourses(res.totalCount);
      })
      .catch(() => {});
  }, []);

  const features = [
    {
      icon: PlayCircle,
      color: 'bg-indigo-100 text-indigo-700',
      title: 'Video HD & Tài liệu PDF',
      desc: 'Không gian học tập 2 cột tối giản theo chuẩn Udemy, tích hợp trình phát video mượt mà và tài liệu bài giảng đính kèm.',
    },
    {
      icon: TrendingUp,
      color: 'bg-emerald-100 text-emerald-700',
      title: 'Theo dõi tiến độ tự động',
      desc: 'Ghi nhận hoàn thành từng bài giảng và tự động tính tỷ lệ phần trăm tiến độ khóa học theo thời gian thực.',
    },
    {
      icon: ClipboardCheck,
      color: 'bg-amber-100 text-amber-700',
      title: 'Thi trắc nghiệm tính giờ',
      desc: 'Ngân hàng câu hỏi đa dạng, đồng hồ đếm ngược, tự động nộp bài khi hết giờ và chấm điểm thang 10 ngay lập tức.',
    },
    {
      icon: MessageSquare,
      color: 'bg-sky-100 text-sky-700',
      title: 'Hỏi đáp Q&A trực tiếp',
      desc: 'Trao đổi, đặt câu hỏi và nhận phản hồi trực tiếp từ giảng viên ngay bên dưới mỗi bài học.',
    },
    {
      icon: CreditCard,
      color: 'bg-purple-100 text-purple-700',
      title: 'Thanh toán VNPay Sandbox',
      desc: 'Ghi danh tức thì khóa miễn phí hoặc thanh toán khóa học trả phí an toàn qua cổng VNPay ký số HMAC-SHA512.',
    },
    {
      icon: ShieldCheck,
      color: 'bg-rose-100 text-rose-700',
      title: 'Bảo mật & Kiểm duyệt chặt',
      desc: 'Xác thực JWT + Refresh Token Rotation, phân quyền RBAC 3 vai trò và quy trình kiểm duyệt chất lượng khóa học.',
    },
  ];

  const learningPaths = [
    {
      badge: 'Nền tảng CodeLearn',
      title: 'Thuật toán & Ngôn ngữ Lõi',
      desc: 'Xây dựng tư duy lập trình vững chắc để chinh phục đồ án và phỏng vấn kỹ thuật.',
      items: [
        'Lập Trình C++ Từ Cơ Bản Đến Thư Viện Chuẩn STL (15 bài)',
        'Lập Trình Java & Hướng Đối Tượng OOP Chuyên Sâu (14 bài)',
        'Cấu Trúc Dữ Liệu và Giải Thuật — Big-O, Tree, Graph, DP (16 bài)',
      ],
      accent: 'border-indigo-200 bg-indigo-50/40',
    },
    {
      badge: 'Phổ biến nhất',
      title: 'Fullstack Web Developer',
      desc: 'Làm chủ trọn bộ công nghệ xây dựng ứng dụng web thực tế từ CSDL đến giao diện SPA.',
      items: [
        'SQL Thực Chiến Từ Cơ Bản Đến Nâng Cao (12 bài)',
        'Lập trình Fullstack ASP.NET Core & ReactJS Thực Chiến (14 bài)',
        'ReactJS 18 & Redux Toolkit + Bảo Mật Web OWASP (18 bài)',
      ],
      accent: 'border-emerald-200 bg-emerald-50/40',
    },
    {
      badge: 'Xu hướng 2026',
      title: 'AI, Cloud DevOps & Mobile',
      desc: 'Mở rộng năng lực triển khai hệ thống đám mây, ứng dụng di động và trí tuệ nhân tạo.',
      items: [
        'Python & Machine Learning Thực Chiến Từ Zero (10 bài)',
        'Docker, Kubernetes & CI/CD Cho Lập Trình Viên Web (8 bài)',
        'Xây Dựng Ứng Dụng Di Động Đa Nền Tảng Với Flutter (8 bài)',
      ],
      accent: 'border-purple-200 bg-purple-50/40',
    },
  ];

  const instructors = [
    {
      name: 'ThS. Trần Minh Đức',
      role: 'Kiến trúc sư Backend & CSDL',
      bio: '8+ năm kinh nghiệm ASP.NET Core, SQL Server, Microservices và Bảo mật ứng dụng Web.',
      avatar: 'https://ui-avatars.com/api/?name=Tran+Minh+Duc&background=047857&color=fff&size=128',
    },
    {
      name: 'Kỹ sư Lê Hoàng Nam',
      role: 'Senior Frontend & DevOps',
      bio: 'Chuyên gia ReactJS 18, TypeScript, Redux Toolkit, Docker và quy trình CI/CD hiện đại.',
      avatar: 'https://ui-avatars.com/api/?name=Le+Hoang+Nam&background=0369a1&color=fff&size=128',
    },
    {
      name: 'TS. Nguyễn Thu Thảo',
      role: 'Giảng viên Thuật toán & AI',
      bio: 'Nghiên cứu chuyên sâu về Cấu trúc dữ liệu & Giải thuật, C++, Python Machine Learning và Flutter.',
      avatar: 'https://ui-avatars.com/api/?name=Nguyen+Thu+Thao&background=7c3aed&color=fff&size=128',
    },
  ];

  const formatPrice = (price) =>
    price === 0 ? 'Miễn phí' : `${Number(price).toLocaleString('vi-VN')} đ`;

  return (
    <div className="bg-slate-50">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-cyan-300" />
              Hệ thống Quản lý Học tập Trực tuyến (E-Learning / LMS)
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              Học lập trình bài bản,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-300">
                làm chủ công nghệ
              </span>{' '}
              cùng EduLMS
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Nền tảng đào tạo trực tuyến ứng dụng <strong>ASP.NET Core</strong> và <strong>ReactJS</strong>.
              Cung cấp lộ trình dài hơi chuẩn thực tế từ C++, Java, Thuật toán, SQL đến Fullstack Web,
              AI và DevOps — tích hợp theo dõi tiến độ tự động và thi trắc nghiệm tính giờ.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/courses"
                className="px-6 py-3.5 bg-indigo-500 hover:bg-indigo-400 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 flex items-center gap-2 transition"
              >
                Khám phá {totalCourses}+ khóa học <ArrowRight className="w-4 h-4" />
              </Link>
              {isAuthenticated ? (
                <Link
                  to="/my-courses"
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition"
                >
                  Tiếp tục khóa học của tôi
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition"
                >
                  Đăng nhập / Trải nghiệm Demo
                </Link>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-3 text-sm text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Nhiều khóa miễn phí 100%
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Video HD + Slide PDF
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Chấm điểm Quiz tức thì
              </span>
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Không gian học tập trực quan
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                  Tiến độ thời gian thực
                </span>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                  alt="Học tập trực tuyến EduLMS"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10">
                  <div className="text-2xl font-extrabold text-white">120+</div>
                  <div className="text-xs text-slate-300 mt-0.5">Bài giảng Video &amp; PDF</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10">
                  <div className="text-2xl font-extrabold text-emerald-400">4.9 / 5 ★</div>
                  <div className="text-xs text-slate-300 mt-0.5">Đánh giá từ học viên</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-extrabold text-indigo-700">{totalCourses}+</div>
            <div className="text-sm text-slate-600 mt-1">Khóa học chuyên sâu</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-emerald-600">120+</div>
            <div className="text-sm text-slate-600 mt-1">Bài giảng &amp; Tài liệu</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-amber-600">8+</div>
            <div className="text-sm text-slate-600 mt-1">Đề thi trắc nghiệm tính giờ</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-blue-700">3 Vai trò</div>
            <div className="text-sm text-slate-600 mt-1">Học viên • Giảng viên • Admin</div>
          </div>
        </div>
      </section>

      {/* 3. CORE FEATURES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Tính năng nổi bật</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
            Mọi công cụ bạn cần trong một hệ thống LMS hiện đại
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Thiết kế tối ưu cho cả người học, giảng viên biên soạn giáo trình và quản trị viên vận hành hệ thống.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. LEARNING PATHS */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Lộ trình gợi ý</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1">
                Học theo lộ trình bài bản từ nền tảng đến thực chiến
              </h2>
            </div>
            <Link to="/courses" className="text-sm font-bold text-indigo-600 hover:underline flex items-center gap-1">
              Xem danh mục đầy đủ <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {learningPaths.map((path) => (
              <div key={path.title} className={`rounded-2xl border p-6 flex flex-col ${path.accent}`}>
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-white text-xs font-bold text-slate-800 shadow-sm mb-3">
                  {path.badge}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2">{path.title}</h3>
                <p className="text-sm text-slate-600 mb-4">{path.desc}</p>
                <ul className="space-y-2.5 text-sm text-slate-700 mb-6 flex-1">
                  {path.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Code2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/courses"
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl text-center transition"
                >
                  Bắt đầu lộ trình này
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED COURSES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Khóa học nổi bật</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Được học viên đăng ký nhiều nhất</h2>
          </div>
          <Link
            to="/courses"
            className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 text-sm font-bold hover:bg-indigo-100 flex items-center gap-1.5"
          >
            Xem tất cả {totalCourses} khóa học <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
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
                <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 line-clamp-2 mb-1.5">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-500 mb-3">GV: {course.instructorName}</p>
                <div className="flex items-center gap-4 text-xs text-slate-600 mb-4">
                  <span className="flex items-center gap-1 text-amber-500 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {course.averageRating}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> {course.lessonCount} bài học
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> {course.studentCount} HV
                  </span>
                </div>
                <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className={`font-extrabold ${course.price === 0 ? 'text-emerald-600' : 'text-indigo-600'}`}>
                    {formatPrice(course.discountPrice ?? course.price)}
                  </span>
                  <span className="text-xs font-semibold text-indigo-600">Chi tiết →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. INSTRUCTORS */}
      <section className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Đội ngũ chuyên gia</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Giảng viên đồng hành cùng bạn</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {instructors.map((gv) => (
              <div key={gv.name} className="bg-slate-50 rounded-2xl border border-slate-200 p-6 text-center">
                <img src={gv.avatar} alt={gv.name} className="w-20 h-20 rounded-full mx-auto mb-4 shadow" />
                <h3 className="font-bold text-lg text-slate-900">{gv.name}</h3>
                <div className="text-xs font-semibold text-indigo-600 mb-2">{gv.role}</div>
                <p className="text-sm text-slate-600">{gv.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-700 text-white p-8 sm:p-12 flex flex-wrap items-center justify-between gap-6 shadow-xl">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
              Sẵn sàng nâng tầm kỹ năng lập trình của bạn?
            </h2>
            <p className="text-indigo-100 text-sm sm:text-base">
              Đăng nhập bằng tài khoản demo có sẵn để trải nghiệm đầy đủ cả 3 phân hệ Học viên, Giảng viên và Quản trị viên.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/courses"
              className="px-6 py-3 bg-white text-indigo-700 font-bold rounded-xl shadow hover:bg-indigo-50 transition"
            >
              Xem danh sách khóa học
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 bg-indigo-900/60 hover:bg-indigo-900 border border-white/20 text-white font-bold rounded-xl transition"
            >
              Đăng nhập ngay
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
