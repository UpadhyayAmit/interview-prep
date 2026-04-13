import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { TodoList } from "@/components/planner/todo-list";

export default function PlannerPage() {
  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          <TodoList />
        </main>
      </div>
    </div>
  );
}
