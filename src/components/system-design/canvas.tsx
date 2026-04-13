"use client";

import { useState, useCallback } from "react";
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Node,
  Edge,
  NodeChange,
  EdgeChange,
  Connection
} from "reactflow";
import "reactflow/dist/style.css";
import { ServerNode, DatabaseNode, ClientNode } from "./custom-nodes";
import { CheckCircle2, Save } from "lucide-react";

const nodeTypes = {
  server: ServerNode,
  database: DatabaseNode,
  client: ClientNode,
};

const initialNodes: Node[] = [
  { id: '1', type: 'client', position: { x: 250, y: 50 }, data: { label: 'Web Client' } },
];

const initialEdges: Edge[] = [];

export function SystemDesignCanvas() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const [score, setScore] = useState<number | null>(null);

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );
  
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  const addNode = (type: string, label: string) => {
    const newNode: Node = {
      id: `${Date.now()}`,
      type,
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: { label },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  const evaluateDiagram = () => {
    // Basic Rubric
    let pts = 0;
    const hasServer = nodes.some(n => n.type === 'server');
    const hasDB = nodes.some(n => n.type === 'database');
    const hasClient = nodes.some(n => n.type === 'client');
    const hasConnections = edges.length > 0;

    if (hasClient) pts += 20;
    if (hasServer) pts += 40;
    if (hasDB) pts += 30;
    if (hasConnections) pts += 10;
    
    setScore(pts);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      {/* Sidebar Tools */}
      <div className="w-64 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col gap-4 z-10">
        <h3 className="text-white font-bold mb-2">Components</h3>
        <button onClick={() => addNode('client', 'Client')} className="flex items-center gap-2 p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm text-left border border-slate-700 transition">
           Add Client
        </button>
        <button onClick={() => addNode('server', 'Server')} className="flex items-center gap-2 p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm text-left border border-slate-700 transition">
           Add Server
        </button>
        <button onClick={() => addNode('database', 'Database')} className="flex items-center gap-2 p-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm text-left border border-slate-700 transition">
           Add Database
        </button>

        <div className="mt-auto flex flex-col gap-2">
          {score !== null && (
            <div className="p-4 bg-cyan-950 border border-cyan-800 rounded-lg mb-2 text-cyan-50">
              <p className="text-xs text-cyan-300 font-bold uppercase tracking-wider">Evaluation Score</p>
              <p className="text-3xl font-black mt-1">{score} / 100</p>
            </div>
          )}
          <button onClick={evaluateDiagram} className="flex items-center justify-center gap-2 w-full p-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-colors">
            <CheckCircle2 size={18} /> Evaluate
          </button>
          <button className="flex items-center justify-center gap-2 w-full p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700">
            <Save size={18} /> Save JSON
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 bg-[#0f172a] border border-slate-800 rounded-xl overflow-hidden relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#1e293b" gap={16} size={2} />
          <Controls className="bg-slate-900 border-none fill-slate-300" />
          <MiniMap 
            className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden" 
            maskColor="#0f172a80"
            nodeColor="#334155"
          />
        </ReactFlow>
      </div>
    </div>
  );
}
