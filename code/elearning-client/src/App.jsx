import React from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import CourseDetailPage from './pages/CourseDetailPage';
import MyCoursesPage from './pages/MyCoursesPage';
import LearningWorkspace from './pages/LearningWorkspace';
import QuizPage from './pages/QuizPage';
import InstructorDashboard from './pages/InstructorDashboard';
import AdminDashboard from './pages/AdminDashboard';

function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user?.role)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/courses" element={<HomePage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          <Route
            path="/my-courses"
            element={
              <ProtectedRoute>
                <MyCoursesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/learn/:courseId"
            element={
              <ProtectedRoute>
                <LearningWorkspace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/:quizId"
            element={
              <ProtectedRoute>
                <QuizPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instructor"
            element={
              <ProtectedRoute roles={['Instructor', 'Admin']}>
                <InstructorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={['Admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-bold text-white text-base">EduLMS — Hệ thống Quản lý Học tập Trực tuyến</div>
            <div className="text-xs text-slate-400 mt-1">
              Đồ án ứng dụng ASP.NET Core Web API, Entity Framework Core, JWT &amp; ReactJS 18
            </div>
          </div>
          <div className="flex items-center gap-5 text-xs font-medium">
            <Link to="/" className="hover:text-white transition">Trang chủ</Link>
            <Link to="/courses" className="hover:text-white transition">Danh mục khóa học</Link>
            <Link to="/my-courses" className="hover:text-white transition">Khóa học của tôi</Link>
            <Link to="/login" className="hover:text-white transition">Đăng nhập</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
