import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { setCredentials } from '../store/authSlice';

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('student@elearning.vn');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister ? { fullName, email, password } : { email, password };
      const data = await axiosClient.post(endpoint, payload);
      dispatch(setCredentials(data));
      if (data.user.role === 'Admin') navigate('/admin');
      else if (data.user.role === 'Instructor') navigate('/instructor');
      else navigate('/my-courses');
    } catch (err) {
      setError(err.response?.data?.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại.');
    } finally {
      setLoading(false);
    }
  };

  const quickFill = (demoEmail) => {
    setIsRegister(false);
    setEmail(demoEmail);
    setPassword('123456');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">
          {isRegister ? 'Tạo tài khoản học viên' : 'Đăng nhập EduLMS'}
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          {isRegister
            ? 'Bắt đầu hành trình học tập trực tuyến cùng EduLMS'
            : 'Đăng nhập để tiếp tục tiến độ học tập và làm bài kiểm tra'}
        </p>

        {!isRegister && (
          <div className="mb-5 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
            <div className="text-xs font-semibold text-indigo-800 mb-2">Tài khoản Demo (mật khẩu: 123456):</div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => quickFill('student@elearning.vn')} className="px-2.5 py-1 text-xs font-medium bg-white border border-indigo-200 rounded-md hover:bg-indigo-100">
                Học viên
              </button>
              <button type="button" onClick={() => quickFill('instructor@elearning.vn')} className="px-2.5 py-1 text-xs font-medium bg-white border border-emerald-200 rounded-md hover:bg-emerald-50">
                Giảng viên
              </button>
              <button type="button" onClick={() => quickFill('admin@elearning.vn')} className="px-2.5 py-1 text-xs font-medium bg-white border border-rose-200 rounded-md hover:bg-rose-50">
                Quản trị viên
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Họ và tên</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Nguyễn Văn A"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="name@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mật khẩu</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm transition disabled:opacity-60"
          >
            {loading ? 'Đang xử lý...' : isRegister ? 'Đăng ký tài khoản' : 'Đăng nhập'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          {isRegister ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'}{' '}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError('');
            }}
            className="font-semibold text-indigo-600 hover:underline"
          >
            {isRegister ? 'Đăng nhập ngay' : 'Đăng ký miễn phí'}
          </button>
        </div>
      </div>
    </div>
  );
}
