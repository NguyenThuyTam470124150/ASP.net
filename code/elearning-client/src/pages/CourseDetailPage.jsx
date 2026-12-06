import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CheckCircle2, CreditCard, Lock, PlayCircle, Star } from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentModal, setPaymentModal] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const fetchDetail = () => {
    setLoading(true);
    axiosClient
      .get(`/courses/${id}`)
      .then(setCourse)
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      const res = await axiosClient.post(`/enrollments/enroll/${id}`);
      if (res.enrolled) {
        navigate(`/learn/${id}`);
      } else if (res.requiresPayment) {
        setPaymentModal(res);
      }
    } catch (err) {
      setStatusMsg(err.response?.data?.message || 'Không thể ghi danh khóa học.');
    }
  };

  const handleConfirmSandboxVnPay = async () => {
    if (!paymentModal) return;
    try {
      await axiosClient.post(`/enrollments/vnpay-sandbox-confirm/${paymentModal.txnRef}`);
      setPaymentModal(null);
      navigate(`/learn/${id}`);
    } catch (err) {
      setStatusMsg(err.response?.data?.message || 'Xác nhận thanh toán thất bại.');
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post(`/courses/${id}/reviews`, {
        rating: Number(reviewRating),
        comment: reviewComment,
      });
      setStatusMsg(res.message);
      setReviewComment('');
      fetchDetail();
    } catch (err) {
      setStatusMsg(err.response?.data?.message || 'Không thể gửi đánh giá.');
    }
  };

  if (loading) return <div className="p-12 text-center text-slate-500">Đang tải thông tin khóa học...</div>;
  if (!course) return <div className="p-12 text-center text-rose-600">Không tìm thấy khóa học.</div>;

  const effectivePrice = course.discountPrice ?? course.price;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {statusMsg && (
        <div className="mb-4 p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-sm">
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Info & Curriculum */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-3">
              {course.categoryName}
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-3">{course.title}</h1>
            <p className="text-slate-600 leading-relaxed mb-4">{course.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <img src={course.instructor.avatarUrl} alt={course.instructor.fullName} className="w-8 h-8 rounded-full" />
                <span className="font-semibold text-slate-800">{course.instructor.fullName}</span>
              </div>
              <span className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-400" /> {course.averageRating} ({course.reviewCount} đánh giá)
              </span>
            </div>
          </div>

          {/* Curriculum */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Nội dung giáo trình</h2>
            <div className="space-y-3">
              {course.sections.map((sec) => (
                <div key={sec.id} className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 font-bold text-slate-800 text-sm">
                    {sec.title}
                  </div>
                  <ul className="divide-y divide-slate-100">
                    {sec.lessons.map((lesson) => (
                      <li key={lesson.id} className="px-4 py-2.5 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-slate-700">
                          {course.isEnrolled || lesson.isPreview ? (
                            <PlayCircle className="w-4 h-4 text-indigo-600" />
                          ) : (
                            <Lock className="w-4 h-4 text-slate-400" />
                          )}
                          {lesson.title}
                        </span>
                        {lesson.isPreview && (
                          <span className="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium">
                            Học thử
                          </span>
                        )}
                      </li>
                    ))}
                    {sec.quizzes.map((q) => (
                      <li key={`q-${q.id}`} className="px-4 py-2.5 flex items-center justify-between text-sm bg-amber-50/50">
                        <span className="font-medium text-amber-800">📝 {q.title}</span>
                        <span className="text-xs text-amber-700">{q.durationMinutes} phút</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Đánh giá của học viên</h2>
            {course.isEnrolled && (
              <form onSubmit={handleSubmitReview} className="mb-6 p-4 bg-slate-50 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <label className="text-sm font-medium text-slate-700">Chấm điểm:</label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(e.target.value)}
                    className="px-3 py-1 rounded-lg border border-slate-300 bg-white text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((s) => (
                      <option key={s} value={s}>{s} sao</option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={2}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Chia sẻ cảm nhận của bạn về khóa học..."
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm"
                />
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700">
                  Gửi đánh giá
                </button>
              </form>
            )}
            <div className="space-y-4">
              {course.reviews.length === 0 ? (
                <p className="text-sm text-slate-500">Chưa có đánh giá nào cho khóa học này.</p>
              ) : (
                course.reviews.map((rev) => (
                  <div key={rev.id} className="pb-4 border-b border-slate-100 last:border-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm text-slate-800">{rev.userName}</span>
                      <span className="text-amber-500 text-sm font-bold">{'★'.repeat(rev.rating)}</span>
                    </div>
                    <p className="text-sm text-slate-600">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right: Enrollment Card */}
        <div>
          <div className="sticky top-24 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md">
            <img src={course.thumbnailUrl} alt={course.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <div className="text-3xl font-extrabold text-indigo-600 mb-4">
                {effectivePrice === 0 ? 'Miễn phí' : `${Number(effectivePrice).toLocaleString('vi-VN')} đ`}
              </div>
              {course.isEnrolled ? (
                <button
                  onClick={() => navigate(`/learn/${course.id}`)}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" /> Vào học ngay
                </button>
              ) : (
                <button
                  onClick={handleEnroll}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" />
                  {effectivePrice === 0 ? 'Đăng ký học miễn phí' : 'Thanh toán qua VNPay Sandbox'}
                </button>
              )}
              <ul className="mt-5 space-y-2 text-sm text-slate-600">
                <li>✓ Truy cập trọn đời mọi bài giảng video &amp; tài liệu PDF</li>
                <li>✓ Tự động lưu tiến độ hoàn thành theo từng bài</li>
                <li>✓ Làm bài thi trắc nghiệm chấm điểm ngay lập tức</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* VNPay Sandbox Modal */}
      {paymentModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Cổng thanh toán VNPay Sandbox</h3>
            <p className="text-sm text-slate-600 mb-4">
              Mã giao dịch: <code className="font-mono font-bold text-indigo-700">{paymentModal.txnRef}</code>
            </p>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-5 text-sm space-y-1">
              <div className="flex justify-between">
                <span>Khóa học:</span>
                <span className="font-semibold text-right">{course.title}</span>
              </div>
              <div className="flex justify-between">
                <span>Số tiền:</span>
                <span className="font-bold text-indigo-600">{Number(paymentModal.amount).toLocaleString('vi-VN')} VNĐ</span>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={handleConfirmSandboxVnPay}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl"
              >
                Xác nhận thanh toán thành công (Demo Sandbox)
              </button>
              <a
                href={paymentModal.paymentUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 text-center border border-indigo-200 text-indigo-700 font-semibold rounded-xl hover:bg-indigo-50 text-sm"
              >
                Mở URL VNPay Sandbox thật
              </a>
              <button
                onClick={() => setPaymentModal(null)}
                className="w-full py-2 text-slate-500 text-sm hover:text-slate-800"
              >
                Hủy giao dịch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
