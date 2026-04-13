import { Flame, Target, Trophy } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
        <p className="text-slate-400">Track your progress and pick up where you left off.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard icon={<Flame className="text-orange-500" />} label="Current Streak" value="3 Days" />
        <StatCard icon={<Trophy className="text-yellow-400" />} label="Total Points" value="1,250" />
        <StatCard icon={<Target className="text-cyan-400" />} label="Tasks Completed" value="12/15" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Today's Tasks</h2>
          <div className="space-y-3">
            {/* Placeholder tasks */}
            <TaskItem title="Implement LRU Cache" category="Coding" status="pending" />
            <TaskItem title="Design a URL Shortener" category="System Design" status="completed" />
            <TaskItem title="Explain HTTP vs HTTPS" category="Voice Mock" status="pending" />
          </div>
        </div>
        
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Topic Readiness</h2>
          <div className="space-y-6">
            <ProgressItem label="Frontend (React)" percentage={45} colorClass="bg-cyan-500" textColor="text-cyan-400" shadowClass="shadow-[0_0_10px_rgba(6,182,212,0.4)]" />
            <ProgressItem label="System Design" percentage={80} colorClass="bg-purple-500" textColor="text-purple-400" shadowClass="shadow-[0_0_10px_rgba(139,92,246,0.4)]" />
            <ProgressItem label="DSA & Algorithms" percentage={15} colorClass="bg-emerald-500" textColor="text-emerald-400" shadowClass="shadow-[0_0_10px_rgba(16,185,129,0.4)]" />
            <ProgressItem label="Backend Dev" percentage={5} colorClass="bg-orange-500" textColor="text-orange-400" shadowClass="shadow-[0_0_10px_rgba(249,115,22,0.4)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center gap-4">
      <div className="p-3 bg-slate-950 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  );
}

function TaskItem({ title, category, status }: { title: string, category: string, status: "pending" | "completed" }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950 border border-slate-800">
      <div className="flex items-center gap-3">
        <div className={`w-4 h-4 rounded-full border ${status === 'completed' ? 'bg-cyan-500 border-cyan-500' : 'border-slate-600'}`}></div>
        <span className={`font-medium ${status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{title}</span>
      </div>
      <span className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded-md font-medium">{category}</span>
    </div>
  );
}

function ProgressItem({ label, percentage, colorClass, textColor, shadowClass }: { label: string, percentage: number, colorClass: string, textColor: string, shadowClass: string }) {
  return (
    <div>
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-medium text-slate-300">{label}</span>
        <span className={`text-xs font-bold ${textColor}`}>{percentage}%</span>
      </div>
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full ${colorClass} rounded-full ${shadowClass}`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}
