import { User, Bell } from "lucide-react";

export function Header() {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 backdrop-blur-sm sticky top-0 z-10">
      <div className="text-sm font-medium text-slate-400">
        Welcome back, Candidate
      </div>
      <div className="flex items-center gap-4 text-slate-300">
        <button className="hover:text-cyan-400 transition-colors">
          <Bell size={20} />
        </button>
        <button className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:border-cyan-400 transition-colors">
          <User size={18} />
        </button>
      </div>
    </header>
  );
}
