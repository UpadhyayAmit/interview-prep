"use client";

import { useState } from "react";
import { Plus, Check, Trash2, Calendar, GripVertical } from "lucide-react";

type Task = {
  id: string;
  title: string;
  category: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  { id: "1", title: "Complete System Design Mock", category: "System Design", completed: false },
  { id: "2", title: "Review React Hooks", category: "Frontend", completed: true },
  { id: "3", title: "Practice Two Sum", category: "Coding", completed: false },
];

const categories = ["Coding", "System Design", "Frontend", "Backend", "Voice Mock"];

export function TodoList() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Coding");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    
    setTasks([
      ...tasks, 
      { id: Date.now().toString(), title: newTaskTitle, category: selectedCategory, completed: false }
    ]);
    setNewTaskTitle("");
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header & Progress */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white mb-2">Interview Preparation Planner</h2>
          <p className="text-slate-400">Track your daily and weekly study goals.</p>
        </div>
        <div className="w-full md:w-64 bg-slate-950 p-4 rounded-xl border border-slate-800">
          <div className="flex justify-between text-sm font-medium mb-2">
            <span className="text-slate-300">Total Progress</span>
            <span className="text-cyan-400">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Add Task Form */}
      <form onSubmit={addTask} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex gap-3 relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
            <Plus size={18} />
          </div>
          <input 
            type="text" 
            placeholder="What do you need to study next?"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-3 pl-10 pr-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>
        <select 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:border-cyan-500 cursor-pointer"
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <button type="submit" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
          Add Task
        </button>
      </form>

      {/* Task List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        {tasks.length === 0 ? (
          <div className="p-12 text-center text-slate-500 flex flex-col items-center">
            <Calendar size={48} className="mb-4 opacity-50" />
            <p className="text-lg font-medium">No tasks yet. Add one above!</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-800">
            {tasks.map(task => (
              <li key={task.id} className={`flex items-center gap-4 p-4 transition-colors hover:bg-slate-800/50 ${task.completed ? 'opacity-60' : ''}`}>
                <button className="text-slate-600 cursor-grab active:cursor-grabbing hover:text-slate-400">
                  <GripVertical size={18} />
                </button>
                
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border transition-colors ${task.completed ? 'bg-cyan-500 border-cyan-500 text-slate-950' : 'border-slate-600 hover:border-cyan-400'}`}
                >
                  {task.completed && <Check size={14} strokeWidth={3} />}
                </button>
                
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className={`font-medium ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                    {task.title}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-md w-fit sm:ml-auto font-medium bg-slate-800 text-slate-300`}>
                    {task.category}
                  </span>
                </div>
                
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
