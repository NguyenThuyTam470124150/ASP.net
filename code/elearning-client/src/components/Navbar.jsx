import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { BookOpen, GraduationCap, LayoutDashboard, LogOut, ShieldCheck } from 'lucide-react';
import { logout } from '../store/authSlice';
import axiosClient from '../api/axiosClient';

export default function Navbar() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      try {
        await axiosClient.post('/auth/logout', { refreshToken });
      } catch {
        // Bỏ qua lỗi mạng khi đăng xuất
      }
    }
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-xl text-indigo-700">
          <div className="p-2 rounded-lg bg-indigo-600 text-white">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span>EduLMS</span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium text-slate-700">
          <Link to="/" className="hover:text-indigo-600 transition">Trang chủ</Link>
          <Link to="/courses" className="hover:text-indigo-600 transition">Khóa học</Link>
          {isAuthenticated && (
            <Link to="/my-courses" className="flex items-center gap-1.5 hover:text-indigo-600 transition">
              <BookOpen className="w-4 h-4" /> Khóa học của tôi
            </Link>
          )}
          {isAuthenticated && (user?.role === 'Instructor' || user?.role === 'Admin') && (
            <Link to="/instructor" className="flex items-center gap-1.5 hover:text-emerald-600 transition">
              <LayoutDashboard className="w-4 h-4" /> Giảng viên
            </Link>
          )}
          {isAuthenticated && user?.role === 'Admin' && (
            <Link to="/admin" className="flex items-center gap-1.5 hover:text-rose-600 transition">
              <ShieldCheck className="w-4 h-4" /> Quản trị
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="hidden sm:flex items-center gap-2 pr-2 border-r border-slate-200">
                <img
                  src={user?.avatarUrl || 'https://ui-avatars.com/api/?name=User'}
                  alt={user?.fullName}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="leading-tight">
                  <div className="text-sm font-semibold text-slate-800">{user?.fullName}</div>
                  <div className="text-xs text-slate-500">{user?.role}</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
              >
                <LogOut className="w-4 h-4" /> Đăng xuất
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition"
            >
              Đăng nhập / Đăng ký
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
