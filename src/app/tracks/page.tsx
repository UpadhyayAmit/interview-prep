import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import Link from "next/link";
import { BrainCircuit, Code, Cloud, Server, Cpu, Database, Blocks, TerminalSquare, Network } from "lucide-react";

export default function TracksPage() {
  const tracks = [
    { id: "ai", title: "AI Engineer", icon: <BrainCircuit size={32} className="text-pink-400" />, desc: "LLMs, Neural Nets, PyTorch, ML System Design" },
    { id: "dotnet", title: ".NET Developer", icon: <Cpu size={32} className="text-purple-500" />, desc: "C#, ASP.NET Core, Entity Framework" },
    { id: "python", title: "Python Developer", icon: <TerminalSquare size={32} className="text-yellow-400" />, desc: "FastAPI, Django, Pandas, Data Structures" },
    { id: "frontend", title: "Frontend (React)", icon: <Code size={32} className="text-cyan-400" />, desc: "React hooks, Next.js, DOM rendering, State" },
    { id: "backend", title: "Backend Developer", icon: <Server size={32} className="text-green-400" />, desc: "REST APIs, GraphQL, Microservices, DB tuning" },
    { id: "cloud", title: "Cloud (Azure)", icon: <Cloud size={32} className="text-blue-500" />, desc: "Azure Functions, CosmosDB, Event Grid" },
    { id: "devops", title: "DevOps", icon: <Network size={32} className="text-orange-400" />, desc: "Docker, Kubernetes, CI/CD, Terraform" },
    { id: "system", title: "System Design", icon: <Blocks size={32} className="text-red-400" />, desc: "Scalability, Load Balancing, Caching, CAP" },
    { id: "dsa", title: "DSA & Coding", icon: <Database size={32} className="text-emerald-400" />, desc: "Trees, Graphs, DP, Sorting Algorithms" }
  ];

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-2">Technical Interview Tracks</h1>
            <p className="text-slate-400 mb-8">Select a domain to start practicing mock MCQs, coding rounds, and system design tailored to that role.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tracks.map(track => (
                <div key={track.id} className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-6 transition-all hover:scale-[1.02] cursor-pointer group">
                  <div className="w-16 h-16 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-6 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all">
                    {track.icon}
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">{track.title}</h2>
                  <p className="text-slate-400 text-sm mb-6 h-10">{track.desc}</p>
                  
                  <div className="flex gap-2 mt-auto flex-col">
                    <Link href={`/reference?track=${track.id}`} className="w-full text-center bg-cyan-950/30 hover:bg-cyan-900/50 border border-cyan-800/50 text-cyan-400 text-sm font-bold py-2.5 rounded-lg transition-colors">
                      Preparation Guide
                    </Link>
                    <div className="flex gap-2">
                      <Link href={`/interview/mock?track=${track.id}`} className="flex-1 text-center bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold py-2 rounded-lg transition-colors">
                        Mock Test
                      </Link>
                      <Link href={`/interview/coding?track=${track.id}`} className="flex-1 text-center bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold py-2 rounded-lg transition-colors">
                        Coding
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
