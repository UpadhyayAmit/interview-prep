import { Handle, Position } from "reactflow";
import { Database, Server, Globe } from "lucide-react";

export function ServerNode({ data }: { data: { label: string } }) {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-slate-800 border-2 border-slate-700 min-w-[120px] flex items-center justify-center gap-2">
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-cyan-400 border-none" />
      <Server size={16} className="text-cyan-400" />
      <div className="font-bold text-slate-100 text-sm">{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-cyan-400 border-none" />
    </div>
  );
}

export function DatabaseNode({ data }: { data: { label: string } }) {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-slate-800 border-2 border-slate-700 min-w-[120px] flex items-center justify-center gap-2">
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-purple-400 border-none" />
      <Database size={16} className="text-purple-400" />
      <div className="font-bold text-slate-100 text-sm">{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-purple-400 border-none" />
    </div>
  );
}

export function ClientNode({ data }: { data: { label: string } }) {
  return (
    <div className="px-4 py-2 shadow-md rounded-md bg-slate-800 border-2 border-slate-700 min-w-[120px] flex items-center justify-center gap-2">
      <Handle type="target" position={Position.Top} className="w-2 h-2 bg-green-400 border-none" />
      <Globe size={16} className="text-green-400" />
      <div className="font-bold text-slate-100 text-sm">{data.label}</div>
      <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-green-400 border-none" />
    </div>
  );
}
