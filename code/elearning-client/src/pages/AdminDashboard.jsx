import React, { useEffect, useState } from 'react';
import { BookOpen, Check, DollarSign, GraduationCap, Users, X } from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [usersData, setUsersData] = useState({ items: [] });
  const [transactions, setTransactions] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // overview | users | transactions

  const loadAll = () => {
    axiosClient.get('/admin/dashboard').then(setStats).catch(() => {});
    axiosClient.get('/admin/users?page=1&pageSize=20').then(setUsersData).catch(() => {});
    axiosClient.get('/admin/transactions').then(setTransactions).catch(() => {});
  };

  useEffect(() => {
    loadAll();
  }, []);

  const approveCourse = async (id) => {
    await axiosClient.put(`/admin/courses/${id}/approve`);
    loadAll();
  };

  const rejectCourse = async (id) => {
    const reason = prompt('Nhập lý do từ chối khóa học:');
    if (!reason?.trim()) return;
    await axiosClient.put(`/admin/courses/${id}/reject`, { reason: reason.trim() });
    loadAll();
  };

  const toggleUserActive = async (user) => {
    await axiosClient.put(`/admin/users/${user.id}/status`, { isActive: !user.isActive });
    loadAll();
  };

  const handleInstructorApproval = async (userId, approve) => {
    await axiosClient.put(`/admin/users/${userId}/instructor-approval?approve=${approve}`);
    loadAll();
  };

  if (!stats) return <div className="p-12 text-center text-slate-500">Đang tải bảng điều khiển Quản trị...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold text-slate-900">Bảng điều khiển Quản trị viên (Admin)</h1>
        <div className="flex gap-2">
          {[
            ['overview', 'Tổng quan & Duyệt khóa học'],
            ['users', 'Quản lý Người dùng'],
            ['transactions', 'Giao dịch VNPay'],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === key ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase mb-2">
            <span>Học viên</span> <Users className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{stats.totalStudents}</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase mb-2">
            <span>Giảng viên</span> <GraduationCap className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{stats.totalInstructors}</div>
          <div className="text-xs text-amber-600 mt-1">{stats.pendingInstructors} yêu cầu chờ duyệt</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase mb-2">
            <span>Khóa học công khai</span> <BookOpen className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{stats.publishedCourses}</div>
          <div className="text-xs text-amber-600 mt-1">{stats.pendingCourses} khóa chờ duyệt</div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase mb-2">
            <span>Tổng doanh thu</span> <DollarSign className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {Number(stats.totalRevenue).toLocaleString('vi-VN')} đ
          </div>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Khóa học chờ kiểm duyệt</h2>
          {stats.pendingCourseList.length === 0 ? (
            <p className="text-sm text-slate-500">Không có khóa học nào đang chờ kiểm duyệt.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {stats.pendingCourseList.map((c) => (
                <div key={c.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-slate-900">{c.title}</div>
                    <div className="text-xs text-slate-500">
                      GV: {c.instructorName} • Danh mục: {c.categoryName} • Giá: {Number(c.price).toLocaleString('vi-VN')} đ
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => approveCourse(c.id)}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Duyệt
                    </button>
                    <button
                      onClick={() => rejectCourse(c.id)}
                      className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold rounded-lg flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" /> Từ chối
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Họ tên</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Vai trò</th>
                <th className="px-4 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {usersData.items.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-medium text-slate-900">{u.fullName}</td>
                  <td className="px-4 py-3 text-slate-600">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-xs font-semibold">{u.role}</span>
                    {u.instructorRequestStatus === 'Pending' && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-xs font-semibold">
                        Xin lên GV
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-semibold ${u.isActive ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {u.isActive ? 'Hoạt động' : 'Đã khóa'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    {u.instructorRequestStatus === 'Pending' && (
                      <button
                        onClick={() => handleInstructorApproval(u.id, true)}
                        className="px-2.5 py-1 bg-emerald-600 text-white text-xs rounded-md font-semibold"
                      >
                        Duyệt GV
                      </button>
                    )}
                    {u.role !== 'Admin' && (
                      <button
                        onClick={() => toggleUserActive(u)}
                        className="px-2.5 py-1 border border-slate-300 text-xs rounded-md hover:bg-slate-100"
                      >
                        {u.isActive ? 'Khóa' : 'Mở khóa'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Mã giao dịch</th>
                <th className="px-4 py-3">Học viên</th>
                <th className="px-4 py-3">Khóa học</th>
                <th className="px-4 py-3">Số tiền</th>
                <th className="px-4 py-3">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-slate-500">Chưa có giao dịch VNPay nào.</td>
                </tr>
              ) : (
                transactions.map((t) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3 font-mono text-xs">{t.txnRef}</td>
                    <td className="px-4 py-3">{t.studentName}</td>
                    <td className="px-4 py-3">{t.courseTitle}</td>
                    <td className="px-4 py-3 font-bold">{Number(t.amount).toLocaleString('vi-VN')} đ</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                        t.status === 'Success' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
