"use client";

import { useState, useEffect, Suspense } from "react";
import { CheckCircle2, Clock, ChevronRight, ChevronLeft } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { MOCK_QUESTIONS } from "@/data/mock-questions";

function TestRunner() {
  const searchParams = useSearchParams();
  const trackId = searchParams.get("track") || "frontend";
  
  // Filter questions for the selected track, or default to all if none exist (fallback)
  const trackQuestions = MOCK_QUESTIONS.filter(q => q.track === trackId);
  const questions = trackQuestions.length > 0 ? trackQuestions : MOCK_QUESTIONS.slice(0, 10);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 mins
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, timeLeft]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handleSelect = (questionId: string, option: string) => {
    setAnswers({ ...answers, [questionId]: option });
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) score++;
    });
    return score;
  };

  if (isSubmitted) {
    const score = calculateScore();
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl mx-auto mt-10 shadow-2xl">
        <CheckCircle2 size={64} className="text-cyan-400 mb-6" />
        <h2 className="text-3xl font-bold text-white mb-2">Test Completed</h2>
        <p className="text-xl text-slate-300 mb-8">You scored {score} out of {questions.length} ({pct}%)</p>
        <div className="flex gap-4">
          <button onClick={() => window.location.href='/dashboard'} className="bg-cyan-500 text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all">
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className="text-white p-6">No questions available for this track yet.</div>;
  }

  const question = questions[currentIdx];

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-6 bg-slate-900 p-4 rounded-xl border border-slate-800">
        <h2 className="text-lg font-bold text-white capitalize">Mock Test: {trackId} Track</h2>
        <div className="flex items-center gap-2 text-cyan-400 font-mono text-xl">
          <Clock size={20} />
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl p-8 flex flex-col shadow-xl">
        <div className="mb-8">
          <span className="text-sm font-medium text-slate-400 uppercase tracking-wider">Question {currentIdx + 1} of {questions.length}</span>
          <h3 className="text-2xl font-semibold text-white mt-2">{question.title}</h3>
          <p className="text-slate-300 mt-4 leading-relaxed text-lg">{question.description}</p>
        </div>

        <div className="flex flex-col gap-3 mt-auto">
          {question.options?.map((opt, i) => (
            <button 
              key={i}
              onClick={() => handleSelect(question.id, opt)}
              className={`p-4 rounded-xl text-left border transition-all ${answers[question.id] === opt ? 'bg-cyan-950 border-cyan-500 text-cyan-50 shadow-[0_0_10px_rgba(6,182,212,0.2)]' : 'bg-slate-950 border-slate-700 text-slate-300 hover:border-slate-500'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-6">
        <button 
          onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
          disabled={currentIdx === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-700 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800"
        >
          <ChevronLeft size={20} /> Previous
        </button>
        
        {currentIdx === questions.length - 1 ? (
          <button 
            onClick={() => setIsSubmitted(true)}
            className="flex items-center gap-2 px-8 py-3 rounded-lg bg-cyan-500 text-slate-900 font-bold hover:bg-cyan-400 border-none shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all"
          >
            Submit Test <CheckCircle2 size={20} />
          </button>
        ) : (
          <button 
            onClick={() => setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1))}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-800 text-white font-medium hover:bg-slate-700 border border-slate-700"
          >
            Next <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}

export function MockTestEngine() {
  return (
    <Suspense fallback={<div className="text-white p-8">Loading Mock Test Engine...</div>}>
      <TestRunner />
    </Suspense>
  );
}
