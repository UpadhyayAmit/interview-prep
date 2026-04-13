import Link from "next/link";
import { ArrowRight, Code2, Layers, Mic } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-50">
      <header className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500 font-bold flex items-center justify-center text-slate-900">IV</div>
          <span className="text-xl font-bold tracking-tight">InterviewPrep</span>
        </div>
        <nav className="flex gap-4 items-center">
          <Link href="/login" className="text-sm font-medium hover:text-cyan-400 transition-colors">Sign In</Link>
          <Link href="/dashboard" className="text-sm font-medium bg-cyan-500 text-slate-900 px-4 py-2 rounded-md hover:bg-cyan-400 transition-colors">Get Started</Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl">
          Master the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Technical Interview</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mb-10">
          The ultimate preparation ecosystem for developers. Practice coding, ace system design, and conquer voice interviews all in one place.
        </p>
        <div className="flex gap-4">
          <Link href="/dashboard" className="flex items-center gap-2 bg-cyan-500 text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-cyan-400 transition-all hover:scale-105">
            Start Preparing for Free <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full text-left">
          <FeatureCard 
            icon={<Code2 className="text-cyan-400" size={32} />}
            title="Coding Environment"
            description="Practice Data Structures and Algorithms with our LeetCode-style editor and automated Judge0 test cases."
          />
          <FeatureCard 
            icon={<Layers className="text-purple-400" size={32} />}
            title="System Design"
            description="Drag and drop scalable architectures on our interactive canvas with automated rubric scoring."
          />
          <FeatureCard 
            icon={<Mic className="text-blue-400" size={32} />}
            title="Voice Mocks"
            description="Simulate real interviews by recording your voice answers. Review them later and track your progress."
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
      <div className="mb-4 bg-slate-950 w-14 h-14 rounded-xl flex items-center justify-center border border-slate-800">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
}
