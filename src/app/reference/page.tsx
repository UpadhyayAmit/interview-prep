"use client";

import { useState, Suspense, useMemo } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";
import { BookOpen, ChevronRight, CheckCircle2, Lightbulb } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { REFERENCE_CATEGORIES } from "@/data/reference-topics";

function ReferenceContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("track") || "frontend";

  const [activeCategoryId, setActiveCategoryId] = useState(initialCat);
  const [activeTopicIdx, setActiveTopicIdx] = useState(0);

  const category = useMemo(
    () => REFERENCE_CATEGORIES.find(c => c.id === activeCategoryId) || REFERENCE_CATEGORIES[0],
    [activeCategoryId]
  );
  const topic = category.topics[activeTopicIdx] || category.topics[0];

  const handleCategoryChange = (catId: string) => {
    setActiveCategoryId(catId);
    setActiveTopicIdx(0);
  };

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Left Topic Sidebar */}
      <aside className="w-72 min-w-[18rem] bg-slate-900/60 border-r border-slate-800 flex flex-col overflow-y-auto">
        <div className="p-4 border-b border-slate-800">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Categories</h2>
          <div className="flex flex-wrap gap-1.5">
            {REFERENCE_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  activeCategoryId === cat.id 
                    ? 'text-slate-900 shadow-lg' 
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
                style={activeCategoryId === cat.id ? { backgroundColor: cat.color } : {}}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 flex-1">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">
            Topics ({category.topics.length})
          </h3>
          <nav className="flex flex-col gap-1">
            {category.topics.map((t, idx) => (
              <button
                key={t.id}
                onClick={() => setActiveTopicIdx(idx)}
                className={`text-left px-3 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
                  activeTopicIdx === idx
                    ? 'bg-slate-800 text-white shadow-md border border-slate-700'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                }`}
              >
                <span 
                  className="w-2 h-2 rounded-full flex-shrink-0" 
                  style={{ backgroundColor: activeTopicIdx === idx ? category.color : '#475569' }}
                />
                <span className="truncate">{t.title}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <Link
            href={`/interview/mock?track=${activeCategoryId}`}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.25)]"
          >
            Take Mock Test <ChevronRight size={16} />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        <div className="p-6 pb-0">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span 
                  className="px-2.5 py-0.5 text-xs font-bold rounded-md"
                  style={{ backgroundColor: category.color + '20', color: category.color }}
                >
                  {category.title}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                <BookOpen className="text-cyan-400" size={24} />
                {topic.title}
              </h1>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 mb-6">
            <p className="text-slate-300 leading-relaxed text-[15px]">{topic.summary}</p>
          </div>

          {/* Key Interview Points */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 mb-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Lightbulb className="text-yellow-400" size={20} />
              Key Interview Points
            </h3>
            <ul className="space-y-3">
              {topic.keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-300 text-[14px] leading-relaxed">
                  <CheckCircle2 size={16} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* React Flow Diagram */}
        <div className="px-6 pb-6 flex-1 min-h-[350px]">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl h-full min-h-[350px]">
            <ReactFlow
              key={topic.id}
              nodes={topic.nodes}
              edges={topic.edges}
              fitView
              attributionPosition="bottom-right"
              proOptions={{ hideAttribution: true }}
            >
              <Background color="#1e293b" gap={16} />
              <Controls className="bg-slate-800 border-none fill-white" />
            </ReactFlow>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ReferencePage() {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col overflow-hidden">
          <Suspense fallback={<div className="p-6 text-white text-xl">Loading Reference Materials...</div>}>
            <ReferenceContent />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
