import { Node, Edge, MarkerType } from "reactflow";

export type FlowData = {
  title: string;
  description: string;
  nodes: Node[];
  edges: Edge[];
};

const commonNodeStyle = { 
  background: '#0f172a', 
  border: '1px solid #1e293b', 
  borderRadius: '8px', 
  padding: '12px', 
  fontWeight: 'bold' 
};

export const CURRICULUM_FLOWS: Record<string, FlowData> = {
  frontend: {
    title: "Frontend (React) Mastery Flow",
    description: "The complete journey of frontend architecture. Follow this path before tackling the React Mock Test.",
    nodes: [
      { id: "f1", position: { x: 300, y: 50 }, data: { label: "1. Core HTML/CSS & Modern Layouts" }, style: { ...commonNodeStyle, color: '#eab308' } },
      { id: "f2", position: { x: 300, y: 150 }, data: { label: "2. JavaScript Fundamentals (ES6+ & Closures)" }, style: { ...commonNodeStyle, color: '#f59e0b' } },
      { id: "f3", position: { x: 300, y: 250 }, data: { label: "3. React Core: Virtual DOM & Lifecycle" }, style: { ...commonNodeStyle, color: '#06b6d4' } },
      { id: "f4", position: { x: 100, y: 350 }, data: { label: "4A. Client-Side State (Zustand/Redux)" }, style: { ...commonNodeStyle, color: '#8b5cf6' } },
      { id: "f5", position: { x: 500, y: 350 }, data: { label: "4B. Server-Side Rendering (Next.js)" }, style: { ...commonNodeStyle, color: '#8b5cf6' } },
      { id: "f6", position: { x: 300, y: 450 }, data: { label: "5. Performance Optimization (Web Vitals)" }, style: { ...commonNodeStyle, color: '#10b981' } }
    ],
    edges: [
      { id: "e1-2", source: "f1", target: "f2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e2-3", source: "f2", target: "f3", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e3-4", source: "f3", target: "f4", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
      { id: "e3-5", source: "f3", target: "f5", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
      { id: "e4-6", source: "f4", target: "f6", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
      { id: "e5-6", source: "f5", target: "f6", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } }
    ]
  },
  backend: {
    title: "Backend & Systems Mastery Flow",
    description: "The core principles of distributed architecture and API design.",
    nodes: [
      { id: "b1", position: { x: 300, y: 50 }, data: { label: "1. Network Protocols (DNS, TCP, HTTP/2)" }, style: { ...commonNodeStyle, color: '#94a3b8' } },
      { id: "b2", position: { x: 300, y: 150 }, data: { label: "2. Load Balancers & Reverse Proxies" }, style: { ...commonNodeStyle, color: '#06b6d4' } },
      { id: "b3", position: { x: 100, y: 250 }, data: { label: "3A. Service Layer (REST / GraphQL)" }, style: { ...commonNodeStyle, color: '#22c55e' } },
      { id: "b4", position: { x: 500, y: 250 }, data: { label: "3B. Async Workers & Message Queues" }, style: { ...commonNodeStyle, color: '#3b82f6' } },
      { id: "b5", position: { x: 300, y: 350 }, data: { label: "4. Database Topologies (SQL Scaling, NoSQL)" }, style: { ...commonNodeStyle, color: '#f59e0b' } },
      { id: "b6", position: { x: 300, y: 450 }, data: { label: "5. Security (OAuth, JWT, WAF)" }, style: { ...commonNodeStyle, color: '#ef4444' } }
    ],
    edges: [
      { id: "e1", source: "b1", target: "b2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e2", source: "b2", target: "b3", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2, strokeDasharray: "5 5" } },
      { id: "e3", source: "b2", target: "b4", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2, strokeDasharray: "5 5" } },
      { id: "e4", source: "b3", target: "b5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e5", source: "b4", target: "b5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e6", source: "b5", target: "b6", animated: true, style: { stroke: '#475569', strokeWidth: 2 } }
    ]
  },
  system: {
    title: "System Design Blueprint",
    description: "High-level overview of scaling applications to millions of users.",
    nodes: [
      { id: "s1", position: { x: 300, y: 50 }, data: { label: "1. Client Apps (Mobile/Web)" }, style: { ...commonNodeStyle, color: '#64748b' } },
      { id: "s2", position: { x: 300, y: 150 }, data: { label: "2. Edge & CDN" }, style: { ...commonNodeStyle, color: '#a855f7' } },
      { id: "s3", position: { x: 300, y: 250 }, data: { label: "3. API Gateway / Auth Layer" }, style: { ...commonNodeStyle, color: '#3b82f6' } },
      { id: "s4", position: { x: 100, y: 350 }, data: { label: "4A. Application Microservices" }, style: { ...commonNodeStyle, color: '#10b981' } },
      { id: "s5", position: { x: 500, y: 350 }, data: { label: "4B. Event Streams (Kafka)" }, style: { ...commonNodeStyle, color: '#f59e0b' } },
      { id: "s6", position: { x: 300, y: 450 }, data: { label: "5. Master-Slave Database Architecture" }, style: { ...commonNodeStyle, color: '#eab308' } }
    ],
    edges: [
      { id: "e1", source: "s1", target: "s2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e2", source: "s2", target: "s3", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e3", source: "s3", target: "s4", animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
      { id: "e4", source: "s3", target: "s5", animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
      { id: "e5", source: "s4", target: "s6", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e6", source: "s5", target: "s6", animated: true, style: { stroke: '#475569', strokeWidth: 2 } }
    ]
  },
  ai: {
    title: "AI Engineer Knowledge Path",
    description: "The core journey to understanding LLMs, RAG, and AI integration architecture.",
    nodes: [
      { id: "a1", position: { x: 300, y: 50 }, data: { label: "1. Transformer Architectures" }, style: { ...commonNodeStyle, color: '#3b82f6' } },
      { id: "a2", position: { x: 300, y: 150 }, data: { label: "2. Prompt Engineering & Context Windows" }, style: { ...commonNodeStyle, color: '#a855f7' } },
      { id: "a3", position: { x: 100, y: 250 }, data: { label: "3A. Embeddings & Semantic Search" }, style: { ...commonNodeStyle, color: '#ec4899' } },
      { id: "a4", position: { x: 500, y: 250 }, data: { label: "3B. Vector Databases (Pinecone/Milvus)" }, style: { ...commonNodeStyle, color: '#10b981' } },
      { id: "a5", position: { x: 300, y: 350 }, data: { label: "4. RAG Implementation (Retrieval-Augmented Gen)" }, style: { ...commonNodeStyle, color: '#f59e0b' } },
      { id: "a6", position: { x: 300, y: 450 }, data: { label: "5. Fine-Tuning (LoRA / QLoRA)" }, style: { ...commonNodeStyle, color: '#ef4444' } }
    ],
    edges: [
      { id: "e1", source: "a1", target: "a2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e2", source: "a2", target: "a3", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e3", source: "a3", target: "a4", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
      { id: "e4", source: "a4", target: "a5", animated: true, style: { stroke: '#10b981', strokeWidth: 2 } },
      { id: "e5", source: "a5", target: "a6", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } }
    ]
  }
};
