import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ClipboardCheck, FileText, MessageSquare, PlayCircle, Send } from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function LearningWorkspace() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [progress, setProgress] = useState(0);
  const [completedIds, setCompletedIds] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // overview | docs | qa
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    axiosClient
      .get(`/courses/${courseId}/curriculum`)
      .then((res) => {
        setCourse(res.course);
        setProgress(res.progressPercent);
        setCompletedIds(res.completedLessonIds || []);
        const firstLesson = res.course?.sections?.[0]?.lessons?.[0];
        if (firstLesson) setActiveLesson(firstLesson);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Bạn chưa có quyền truy cập nội dung khóa học này.');
      });
  }, [courseId]);

  useEffect(() => {
    if (!activeLesson) return;
    axiosClient
      .get(`/courses/lessons/${activeLesson.id}/comments`)
      .then(setComments)
      .catch(() => setComments([]));
  }, [activeLesson]);

  const handleCompleteLesson = async () => {
    if (!activeLesson) return;
    try {
      const res = await axiosClient.post(`/progress/complete/${activeLesson.id}`);
      setProgress(res.progressPercent);
      if (!completedIds.includes(activeLesson.id)) {
        setCompletedIds((prev) => [...prev, activeLesson.id]);
      }
      setToast('Đã ghi nhận hoàn thành bài học!');
      setTimeout(() => setToast(''), 3000);
    } catch (err) {
      setToast(err.response?.data?.message || 'Không thể cập nhật tiến độ.');
    }
  };

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !activeLesson) return;
    try {
      await axiosClient.post(`/courses/lessons/${activeLesson.id}/comments`, {
        content: newComment.trim(),
        parentCommentId: null,
      });
      setNewComment('');
      const refreshed = await axiosClient.get(`/courses/lessons/${activeLesson.id}/comments`);
      setComments(refreshed);
    } catch (err) {
      setToast(err.response?.data?.message || 'Không thể gửi câu hỏi.');
    }
  };

  if (error) {
    return (
      <div className="max-w-xl mx-auto mt-16 bg-white p-8 rounded-2xl border border-rose-200 text-center">
        <p className="text-rose-600 font-semibold mb-4">{error}</p>
        <Link to={`/courses/${courseId}`} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold">
          Quay lại trang khóa học
        </Link>
      </div>
    );
  }

  if (!course) return <div className="p-12 text-center text-slate-500">Đang tải không gian học tập...</div>;

  const isCurrentDone = activeLesson && completedIds.includes(activeLesson.id);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-slate-50">
      {/* Top workspace bar */}
      <div className="bg-slate-900 text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to="/my-courses" className="text-slate-300 hover:text-white flex items-center gap-1 text-sm">
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </Link>
          <span className="text-slate-500">|</span>
          <h1 className="font-bold text-sm sm:text-base">{course.title}</h1>
        </div>
        <div className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs sm:text-sm font-bold">
          Tiến độ: {progress}% ({completedIds.length} bài hoàn thành)
        </div>
      </div>

      {toast && (
        <div className="bg-emerald-50 border-b border-emerald-200 text-emerald-800 px-6 py-2 text-sm font-medium">
          {toast}
        </div>
      )}

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Cột trái: Video Player + Tabs */}
        <div className="lg:w-8/12 p-4 sm:p-6">
          <div className="bg-black rounded-xl overflow-hidden aspect-video shadow-lg">
            <video
              key={activeLesson?.videoUrl}
              controls
              className="w-full h-full"
              src={activeLesson?.videoUrl}
            />
          </div>

          <div className="mt-4 bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">{activeLesson?.title}</h2>
              <p className="text-xs text-slate-500">Giảng viên: {course.instructorName}</p>
            </div>
            <button
              onClick={handleCompleteLesson}
              className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5 transition ${
                isCurrentDone
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCurrentDone ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành'}
            </button>
          </div>

          {/* Tabs: Tổng quan | Tài liệu PDF | Hỏi đáp Q&A */}
          <div className="mt-4 bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="flex border-b border-slate-200 text-sm font-semibold">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-5 py-3 border-b-2 transition ${
                  activeTab === 'overview' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-600'
                }`}
              >
                Tổng quan bài học
              </button>
              <button
                onClick={() => setActiveTab('docs')}
                className={`px-5 py-3 border-b-2 flex items-center gap-1.5 transition ${
                  activeTab === 'docs' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-600'
                }`}
              >
                <FileText className="w-4 h-4" /> Tài liệu đính kèm
              </button>
              <button
                onClick={() => setActiveTab('qa')}
                className={`px-5 py-3 border-b-2 flex items-center gap-1.5 transition ${
                  activeTab === 'qa' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-600'
                }`}
              >
                <MessageSquare className="w-4 h-4" /> Hỏi đáp Q&amp;A ({comments.length})
              </button>
            </div>

            <div className="p-5">
              {activeTab === 'overview' && (
                <div className="text-sm text-slate-600 space-y-2">
                  <p>Đang học bài: <strong className="text-slate-900">{activeLesson?.title}</strong></p>
                  <p>Sau khi xem hết video, nhấn <strong>Đánh dấu hoàn thành</strong> để hệ thống tự động cập nhật tiến độ khóa học.</p>
                </div>
              )}

              {activeTab === 'docs' && (
                <div className="text-sm">
                  {activeLesson?.documentUrl ? (
                    <a
                      href={activeLesson.documentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-50 text-indigo-700 font-semibold hover:bg-indigo-100"
                    >
                      <FileText className="w-4 h-4" />
                      {activeLesson.documentName || 'Tải tài liệu bài giảng (PDF)'}
                    </a>
                  ) : (
                    <p className="text-slate-500">Bài học này không có tài liệu đính kèm.</p>
                  )}
                </div>
              )}

              {activeTab === 'qa' && (
                <div className="space-y-4">
                  <form onSubmit={handlePostComment} className="flex gap-2">
                    <input
                      type="text"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Đặt câu hỏi thảo luận về bài học này..."
                      className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold flex items-center gap-1"
                    >
                      <Send className="w-4 h-4" /> Gửi
                    </button>
                  </form>

                  <div className="space-y-3">
                    {comments.length === 0 ? (
                      <p className="text-sm text-slate-500">Chưa có câu hỏi nào. Hãy là người đầu tiên thảo luận!</p>
                    ) : (
                      comments.map((c) => (
                        <div key={c.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-sm text-slate-800">{c.userName}</span>
                            <span className="text-xs px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">{c.userRole}</span>
                          </div>
                          <p className="text-sm text-slate-700">{c.content}</p>
                          {c.replies?.length > 0 && (
                            <div className="mt-3 pl-4 border-l-2 border-indigo-200 space-y-2">
                              {c.replies.map((r) => (
                                <div key={r.id} className="text-sm">
                                  <span className="font-bold text-emerald-700">{r.userName} ({r.userRole}): </span>
                                  <span className="text-slate-700">{r.content}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cột phải: Nội dung giáo trình */}
        <div className="lg:w-4/12 bg-white border-l border-slate-200 p-4 sm:p-5">
          <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-3">
            Nội dung khóa học
          </h3>
          <div className="mb-4">
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="space-y-3">
            {course.sections?.map((sec) => (
              <div key={sec.id} className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="bg-slate-100 px-3.5 py-2.5 font-bold text-sm text-slate-800">
                  {sec.title}
                </div>
                <ul className="divide-y divide-slate-100">
                  {sec.lessons?.map((lesson) => {
                    const done = completedIds.includes(lesson.id);
                    const active = activeLesson?.id === lesson.id;
                    return (
                      <li
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`px-3.5 py-2.5 text-sm cursor-pointer flex items-center gap-2 transition ${
                          active
                            ? 'bg-indigo-50 text-indigo-700 font-semibold'
                            : done
                            ? 'bg-emerald-50/40 text-slate-700 hover:bg-emerald-50'
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <PlayCircle className="w-4 h-4 text-indigo-500 shrink-0" />
                        )}
                        <span className="line-clamp-2">{lesson.title}</span>
                      </li>
                    );
                  })}
                  {sec.quizzes?.map((q) => (
                    <li key={`quiz-${q.id}`} className="bg-amber-50/60 hover:bg-amber-100/70 transition">
                      <Link
                        to={`/quiz/${q.id}`}
                        className="px-3.5 py-2.5 text-sm font-semibold text-amber-800 flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2">
                          <ClipboardCheck className="w-4 h-4 shrink-0" />
                          {q.title}
                        </span>
                        <span className="text-xs">{q.durationMinutes}p</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
