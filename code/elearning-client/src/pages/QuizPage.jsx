import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, XCircle } from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function QuizPage() {
  const { quizId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    axiosClient.get(`/quizzes/${quizId}`).then((data) => {
      setQuiz(data);
      setSecondsLeft((data.durationMinutes || 10) * 60);
    });
  }, [quizId]);

  useEffect(() => {
    if (!quiz || result || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [quiz, result, secondsLeft]);

  const handleSubmit = async () => {
    if (submitting || result) return;
    setSubmitting(true);
    try {
      const payload = {
        answers: Object.entries(answers).map(([questionId, selectedOption]) => ({
          questionId: Number(questionId),
          selectedOption,
        })),
      };
      const res = await axiosClient.post(`/quizzes/${quizId}/submit`, payload);
      setResult(res);
    } finally {
      setSubmitting(false);
    }
  };

  if (!quiz) return <div className="p-12 text-center text-slate-500">Đang tải đề thi trắc nghiệm...</div>;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <Link to={`/learn/${quiz.courseId}`} className="flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Quay lại khóa học
        </Link>
        {!result && (
          <div className={`px-4 py-2 rounded-xl font-mono font-bold flex items-center gap-2 ${
            secondsLeft < 60 ? 'bg-rose-100 text-rose-700' : 'bg-indigo-100 text-indigo-800'
          }`}>
            <Clock className="w-4 h-4" /> {mins}:{secs}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-1">{quiz.title}</h1>
        <p className="text-sm text-slate-500">
          Thời gian: {quiz.durationMinutes} phút • Điểm đạt tối thiểu: {quiz.passScore}/10 • Tổng số câu: {quiz.questions.length}
        </p>
      </div>

      {result ? (
        <div className={`rounded-2xl border p-8 text-center mb-6 ${
          result.isPassed ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'
        }`}>
          {result.isPassed ? (
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
          ) : (
            <XCircle className="w-12 h-12 text-rose-600 mx-auto mb-3" />
          )}
          <h2 className="text-2xl font-extrabold mb-1">
            {result.isPassed ? 'Chúc mừng! Bạn đã ĐẠT bài kiểm tra' : 'Chưa đạt yêu cầu — Hãy ôn tập và thử lại'}
          </h2>
          <p className="text-lg font-bold text-slate-800 mb-4">
            Điểm số: {result.score} / 10 (Đúng {result.correctCount}/{result.totalQuestions} câu)
          </p>
          <button
            onClick={() => {
              setResult(null);
              setAnswers({});
              setSecondsLeft((quiz.durationMinutes || 10) * 60);
            }}
            className="px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700"
          >
            Làm lại bài thi
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {quiz.questions.map((q, idx) => (
            <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="font-bold text-slate-900 mb-3">
                Câu {idx + 1}: {q.content}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  ['A', q.optionA],
                  ['B', q.optionB],
                  ['C', q.optionC],
                  ['D', q.optionD],
                ].map(([optKey, optText]) => (
                  <label
                    key={optKey}
                    className={`p-3 rounded-xl border cursor-pointer text-sm flex items-start gap-2.5 transition ${
                      answers[q.id] === optKey
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-900 font-semibold'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q-${q.id}`}
                      checked={answers[q.id] === optKey}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optKey }))}
                      className="mt-1"
                    />
                    <span><strong>{optKey}.</strong> {optText}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div className="flex justify-end pt-2">
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow"
            >
              {submitting ? 'Đang chấm điểm...' : 'Nộp bài & Xem kết quả'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
