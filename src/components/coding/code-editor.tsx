"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Play, Send } from "lucide-react";

export function CodeEditor() {
  const [code, setCode] = useState('console.log("Hello, InterviewPrep!");');
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput("Running...");
    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language_id: 63, // JavaScript (Node.js 12.14.0)
          source_code: code,
          stdin: ""
        })
      });

      const data = await res.json();
      if (data.stdout) {
        setOutput(data.stdout);
      } else if (data.stderr) {
        setOutput(data.stderr);
      } else if (data.compile_output) {
        setOutput(data.compile_output);
      } else {
        setOutput(data.message || "Unknown error occurred.");
      }
    } catch (err) {
      setOutput("Failed to connect to execution engine.");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      {/* Left Pane: Question Description */}
      <div className="w-1/3 bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-4">1. Two Sum</h2>
        <div className="flex gap-2 mb-6">
          <span className="text-xs font-medium px-2 py-1 bg-green-500/20 text-green-400 rounded-md">Easy</span>
          <span className="text-xs font-medium px-2 py-1 bg-slate-800 text-slate-300 rounded-md">Array</span>
        </div>
        <div className="text-slate-300 space-y-4">
          <p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.</p>
          <p>You may assume that each input would have exactly one solution, and you may not use the same element twice.</p>
          <p className="font-semibold text-white mt-6">Example 1:</p>
          <pre className="bg-slate-950 p-3 rounded-lg text-sm border border-slate-800">
            <code className="text-cyan-400">Input: nums = [2,7,11,15], target = 9{'\n'}Output: [0,1]</code>
          </pre>
        </div>
      </div>

      {/* Right Pane: Editor & Console */}
      <div className="w-2/3 flex flex-col gap-4">
        {/* Editor Area */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
            <select className="bg-slate-900 text-white text-sm border-none outline-none cursor-pointer">
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="csharp">C#</option>
            </select>
            <div className="flex gap-2">
              <button 
                onClick={handleRun} 
                disabled={isRunning}
                className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
              >
                <Play size={14} /> Run
              </button>
              <button className="flex items-center gap-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-3 py-1.5 rounded-md text-sm font-bold transition-colors">
                <Send size={14} /> Submit
              </button>
            </div>
          </div>
          <div className="flex-1">
            <Editor
              height="100%"
              theme="vs-dark"
              language="javascript"
              value={code}
              onChange={(val) => setCode(val || "")}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "var(--font-mono)",
                padding: { top: 16 }
              }}
            />
          </div>
        </div>

        {/* Console Area */}
        <div className="h-48 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden">
          <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 text-sm font-medium text-slate-400">
            Test Results
          </div>
          <div className="p-4 flex-1 overflow-auto font-mono text-sm text-slate-300">
            {output ? (
              <pre className="whitespace-pre-wrap">{output}</pre>
            ) : (
              <span className="text-slate-600">Run your code to see results here.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
