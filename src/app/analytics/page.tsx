import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { BarChart, CheckCircle2 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-500 mb-6">
            <BarChart size={36} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Analytics & Insights</h1>
          <p className="text-slate-400 max-w-lg mb-8">
            Your detailed performance graphs and weak area radar charts will appear here as you complete more mock tests and coding exercises.
          </p>
          <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg border border-slate-700 font-medium transition-colors">
            <CheckCircle2 size={18} className="text-cyan-400" /> Start a Mock Test
          </button>
        </main>
      </div>
    </div>
  );
}
