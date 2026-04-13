import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mb-6">
            <Settings size={36} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Account Settings</h1>
          <p className="text-slate-400 max-w-lg mb-8">
            Manage your profile, preferences, theme settings, and connect your authentication methods here.
          </p>
        </main>
      </div>
    </div>
  );
}
