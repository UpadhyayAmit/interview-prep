import Link from "next/link";
import {
  LayoutDashboard,
  CalendarCheck,
  Code,
  Mic,
  BarChart2,
  Settings,
  BookOpen
} from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col min-h-screen p-4 gap-6">
      <div className="flex items-center gap-3 px-2">
        <div className="w-8 h-8 rounded-lg bg-cyan-500 font-bold flex items-center justify-center text-slate-900">
          IV
        </div>
        <span className="text-xl font-bold text-white tracking-tight">InterviewPrep</span>
      </div>
      <nav className="flex flex-col gap-2">
        <NavItem href="/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" />
        <NavItem href="/planner" icon={<CalendarCheck size={20} />} label="Planner" />
        <NavItem href="/reference" icon={<BookOpen size={20} />} label="Reference Guides" />
        <NavItem href="/tracks" icon={<Code size={20} />} label="Role Tracks" />
        <NavItem href="/interview/coding" icon={<Code size={20} />} label="Code Editor" />
        <NavItem href="/interview/system" icon={<Code size={20} />} label="System Design" />
        <NavItem href="/interview/voice" icon={<Mic size={20} />} label="Voice Mocks" />
        <NavItem href="/analytics" icon={<BarChart2 size={20} />} label="Analytics" />
      </nav>
      <div className="mt-auto">
        <NavItem href="/settings" icon={<Settings size={20} />} label="Settings" />
      </div>
    </aside>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-3 px-3 py-2 rounded-md text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-colors"
    >
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );
}
