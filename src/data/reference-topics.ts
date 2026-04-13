import { Node, Edge } from "reactflow";

export type TopicDetail = {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  nodes: Node[];
  edges: Edge[];
};

export type CategoryData = {
  id: string;
  title: string;
  color: string;
  topics: TopicDetail[];
};

const ns = (color: string) => ({
  background: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '12px', fontWeight: 'bold' as const, color
});

export const REFERENCE_CATEGORIES: CategoryData[] = [
  {
    id: "frontend", title: "Frontend (React)", color: "#06b6d4",
    topics: [
      {
        id: "virtual-dom", title: "Virtual DOM & Reconciliation", summary: "React maintains a lightweight in-memory copy of the real DOM called the Virtual DOM. When state changes, React creates a new Virtual DOM tree, diffs it against the previous one (Reconciliation), and only applies the minimal set of changes to the real DOM. This batching strategy drastically reduces expensive DOM manipulations.",
        keyPoints: ["Virtual DOM is a JS object representation of the real DOM", "Diffing algorithm compares old and new trees in O(n) time", "React batches multiple state updates into a single re-render", "Keys help React identify which list items changed efficiently", "React Fiber enables incremental rendering and prioritization"],
        nodes: [
          { id: "1", position: { x: 50, y: 50 }, data: { label: "State Change Triggered" }, style: ns('#f59e0b') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "New Virtual DOM Tree Created" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 50, y: 250 }, data: { label: "Diff Algorithm (Reconciliation)" }, style: ns('#8b5cf6') },
          { id: "4", position: { x: 50, y: 350 }, data: { label: "Minimal Patches Applied to Real DOM" }, style: ns('#22c55e') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e3", source: "3", target: "4", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
      {
        id: "hooks", title: "React Hooks Deep Dive", summary: "Hooks let you use state and other React features in functional components. useState manages local state, useEffect handles side effects (API calls, subscriptions), useContext accesses context, useMemo/useCallback optimize performance by memoizing values and functions, and useRef persists values across renders without triggering re-renders.",
        keyPoints: ["useState returns [value, setter] — triggers re-render on change", "useEffect runs after render; cleanup function prevents memory leaks", "Empty dependency array [] = runs once on mount only", "useMemo caches expensive computations; useCallback caches function references", "Custom hooks extract reusable stateful logic across components"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Component Renders" }, style: ns('#64748b') },
          { id: "2", position: { x: 50, y: 130 }, data: { label: "useState (Local State)" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 350, y: 130 }, data: { label: "useEffect (Side Effects)" }, style: ns('#f59e0b') },
          { id: "4", position: { x: 50, y: 230 }, data: { label: "useMemo / useCallback" }, style: ns('#8b5cf6') },
          { id: "5", position: { x: 350, y: 230 }, data: { label: "useRef (Persistent Ref)" }, style: ns('#22c55e') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
          { id: "e4", source: "3", target: "5", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
        ],
      },
      {
        id: "ssr-next", title: "SSR & Next.js Architecture", summary: "Server-Side Rendering (SSR) generates HTML on the server for each request, improving SEO and initial load times. Next.js extends this with Static Site Generation (SSG), Incremental Static Regeneration (ISR), and the App Router with React Server Components (RSC) which run exclusively on the server, reducing client-side JavaScript.",
        keyPoints: ["SSR: HTML generated per request on server — great for dynamic SEO pages", "SSG: HTML generated at build time — fastest possible delivery via CDN", "ISR: Regenerate static pages in background after a revalidation interval", "React Server Components reduce client JS bundle by running on server only", "Client Components use 'use client' directive for interactivity"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "User Request" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 50, y: 130 }, data: { label: "SSR (Server Render)" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 350, y: 130 }, data: { label: "SSG (Pre-built HTML)" }, style: ns('#22c55e') },
          { id: "4", position: { x: 200, y: 230 }, data: { label: "ISR (Background Rebuild)" }, style: ns('#f59e0b') },
          { id: "5", position: { x: 200, y: 330 }, data: { label: "Client Hydration" }, style: ns('#8b5cf6') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e4", source: "3", target: "4", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e5", source: "4", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
      {
        id: "state-mgmt", title: "State Management Patterns", summary: "React state management ranges from local useState for simple cases, to Context API for theme/auth sharing, to external libraries like Redux/Zustand for complex global state. The key decision depends on how frequently state updates, how many components consume it, and whether you need middleware (logging, async thunks).",
        keyPoints: ["Local state (useState) is best for component-scoped UI state", "Context API works for low-frequency global data (theme, auth, locale)", "Context causes all consumers to re-render on any value change", "Redux/Zustand use selectors to prevent unnecessary re-renders", "Server state (React Query/SWR) handles API caching separately from UI state"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Application State" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "Local: useState/useReducer" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 350, y: 150 }, data: { label: "Global: Context / Redux" }, style: ns('#8b5cf6') },
          { id: "4", position: { x: 200, y: 270 }, data: { label: "Server: React Query / SWR" }, style: ns('#22c55e') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
          { id: "e3", source: "1", target: "4", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
        ],
      },
      {
        id: "web-perf", title: "Web Performance & Core Vitals", summary: "Core Web Vitals are Google's key metrics for user experience: LCP (Largest Contentful Paint) measures loading speed, INP (Interaction to Next Paint) measures responsiveness, and CLS (Cumulative Layout Shift) measures visual stability. Optimizing these requires lazy loading, image optimization, font preloading, and minimizing layout shifts.",
        keyPoints: ["LCP < 2.5s: Optimize largest image/text block above the fold", "INP < 200ms: Minimize JavaScript blocking the main thread", "CLS < 0.1: Reserve space for images/ads to prevent layout jumps", "Code splitting with dynamic imports reduces initial bundle size", "Use next/image for automatic WebP conversion and lazy loading"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Page Load Begins" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 50, y: 130 }, data: { label: "LCP (Loading Speed)" }, style: ns('#22c55e') },
          { id: "3", position: { x: 200, y: 130 }, data: { label: "INP (Responsiveness)" }, style: ns('#f59e0b') },
          { id: "4", position: { x: 350, y: 130 }, data: { label: "CLS (Visual Stability)" }, style: ns('#ef4444') },
          { id: "5", position: { x: 200, y: 250 }, data: { label: "Optimized UX Score" }, style: ns('#06b6d4') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e3", source: "1", target: "4", animated: true, style: { stroke: '#ef4444', strokeWidth: 2 } },
          { id: "e4", source: "2", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e5", source: "3", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e6", source: "4", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
    ]
  },
  {
    id: "backend", title: "Backend Development", color: "#22c55e",
    topics: [
      {
        id: "rest-api", title: "REST API Design Principles", summary: "RESTful APIs follow a resource-oriented architecture using standard HTTP methods: GET (read), POST (create), PUT (full update), PATCH (partial update), DELETE (remove). Good REST design includes proper status codes, versioning (v1/v2), pagination, filtering, and HATEOAS links for discoverability.",
        keyPoints: ["Use nouns for endpoints (/users, /orders), not verbs (/getUser)", "GET is safe and idempotent; POST is neither", "PUT is idempotent (same result on repeat); PATCH may not be", "Use 201 Created for POST, 204 No Content for DELETE, 404 Not Found", "Version APIs via URL path (/api/v1/) or Accept header"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Client Request" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "GET /api/v1/users" }, style: ns('#22c55e') },
          { id: "3", position: { x: 200, y: 150 }, data: { label: "POST /api/v1/users" }, style: ns('#06b6d4') },
          { id: "4", position: { x: 350, y: 150 }, data: { label: "DELETE /api/v1/users/:id" }, style: ns('#ef4444') },
          { id: "5", position: { x: 200, y: 270 }, data: { label: "JSON Response + Status Code" }, style: ns('#f59e0b') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e3", source: "1", target: "4", animated: true, style: { stroke: '#ef4444', strokeWidth: 2 } },
          { id: "e4", source: "2", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e5", source: "3", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e6", source: "4", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
      {
        id: "auth-security", title: "Authentication & Security", summary: "Modern authentication uses OAuth 2.0 flows for third-party login, JWTs for stateless session tokens, and refresh tokens for long-lived sessions. Security best practices include HTTPS everywhere, input validation, parameterized SQL queries (prevent injection), rate limiting, CORS configuration, and helmet headers.",
        keyPoints: ["JWT contains Header.Payload.Signature — signed but NOT encrypted by default", "Access tokens should be short-lived (15min); refresh tokens are long-lived", "Store tokens in httpOnly cookies, never localStorage (XSS vulnerable)", "OAuth 2.0 Authorization Code flow is most secure for web apps", "Always hash passwords with bcrypt/argon2 — never store plaintext"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "User Login Request" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 200, y: 130 }, data: { label: "OAuth Provider / Credentials" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 50, y: 230 }, data: { label: "JWT Access Token (15min)" }, style: ns('#22c55e') },
          { id: "4", position: { x: 350, y: 230 }, data: { label: "Refresh Token (7 days)" }, style: ns('#f59e0b') },
          { id: "5", position: { x: 200, y: 330 }, data: { label: "Protected API Access" }, style: ns('#8b5cf6') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e4", source: "3", target: "5", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
        ],
      },
      {
        id: "databases", title: "Database Design & Optimization", summary: "Relational databases (PostgreSQL, MySQL) excel at structured data with ACID guarantees. NoSQL databases (MongoDB, DynamoDB) provide flexible schemas and horizontal scalability. Key optimization techniques include indexing (B-Tree, Hash), query planning (EXPLAIN), normalization vs denormalization, and connection pooling.",
        keyPoints: ["B-Tree indexes speed up range queries; Hash indexes for equality lookups", "Normalize to 3NF to reduce redundancy; denormalize for read-heavy workloads", "Use EXPLAIN ANALYZE to identify slow queries and missing indexes", "Connection pooling (PgBouncer) prevents exhausting database connections", "Partitioning large tables by date/range improves query performance"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Application Query" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 200, y: 130 }, data: { label: "Connection Pool" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 50, y: 230 }, data: { label: "SQL (PostgreSQL)" }, style: ns('#3b82f6') },
          { id: "4", position: { x: 350, y: 230 }, data: { label: "NoSQL (MongoDB)" }, style: ns('#22c55e') },
          { id: "5", position: { x: 200, y: 330 }, data: { label: "Indexes & Query Optimization" }, style: ns('#f59e0b') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e4", source: "3", target: "5", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e5", source: "4", target: "5", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
        ],
      },
      {
        id: "caching", title: "Caching Strategies", summary: "Caching improves performance by storing frequently accessed data closer to the consumer. Redis and Memcached are popular in-memory caches. Strategies include Cache-Aside (lazy load), Write-Through (sync write), Write-Behind (async write), and Read-Through patterns. Cache invalidation ('the hardest problem in CS') uses TTL, event-based purging, or versioned keys.",
        keyPoints: ["Cache-Aside: App checks cache first, loads from DB on miss, writes to cache", "Write-Through: Every DB write simultaneously updates the cache", "TTL (Time-To-Live) auto-expires stale cache entries", "Cache stampede: Use locking or pre-warming to prevent thundering herd", "Redis supports data structures (lists, sets, sorted sets) beyond simple key-value"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Application Request" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 200, y: 130 }, data: { label: "Cache Layer (Redis)" }, style: ns('#ef4444') },
          { id: "3", position: { x: 50, y: 250 }, data: { label: "Cache HIT → Return Data" }, style: ns('#22c55e') },
          { id: "4", position: { x: 350, y: 250 }, data: { label: "Cache MISS → Query DB" }, style: ns('#f59e0b') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
        ],
      },
      {
        id: "message-queues", title: "Message Queues & Event-Driven", summary: "Message queues (RabbitMQ, AWS SQS) and event streaming platforms (Apache Kafka) decouple producers from consumers, enabling asynchronous processing. Producers publish messages to queues/topics; consumers process them independently. This pattern handles traffic spikes, enables retry logic, and allows systems to scale components independently.",
        keyPoints: ["Queues (RabbitMQ/SQS): point-to-point, message consumed once by one consumer", "Topics (Kafka): pub-sub, message delivered to all subscribed consumer groups", "Dead Letter Queues (DLQ) capture failed messages for debugging", "Kafka provides ordered, durable event logs with configurable retention", "Event sourcing stores every state change as an immutable event"],
        nodes: [
          { id: "1", position: { x: 50, y: 100 }, data: { label: "Producer Service" }, style: ns('#06b6d4') },
          { id: "2", position: { x: 250, y: 100 }, data: { label: "Message Broker" }, style: ns('#f59e0b') },
          { id: "3", position: { x: 450, y: 50 }, data: { label: "Consumer A" }, style: ns('#22c55e') },
          { id: "4", position: { x: 450, y: 180 }, data: { label: "Consumer B" }, style: ns('#8b5cf6') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
        ],
      },
    ]
  },
  {
    id: "system", title: "System Design", color: "#ef4444",
    topics: [
      {
        id: "load-balancing", title: "Load Balancing & Scalability", summary: "Load balancers distribute incoming traffic across multiple backend servers to prevent any single server from being overwhelmed. Common algorithms include Round Robin, Least Connections, and IP Hash. Layer 4 (TCP) load balancers are faster; Layer 7 (HTTP) provide content-based routing. Auto-scaling groups dynamically add/remove servers based on CPU/memory thresholds.",
        keyPoints: ["Round Robin: rotates requests equally; Least Connections: sends to least busy server", "Health checks periodically verify backend server availability", "Sticky sessions bind a user to one server (useful for session state)", "Layer 7 can route by URL path, headers, or cookies", "Horizontal scaling (more servers) preferred over vertical (bigger server)"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Millions of Users" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 200, y: 130 }, data: { label: "Load Balancer (Nginx/ALB)" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 50, y: 250 }, data: { label: "Server 1" }, style: ns('#22c55e') },
          { id: "4", position: { x: 200, y: 250 }, data: { label: "Server 2" }, style: ns('#22c55e') },
          { id: "5", position: { x: 350, y: 250 }, data: { label: "Server N" }, style: ns('#22c55e') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e4", source: "2", target: "5", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
        ],
      },
      {
        id: "cap-theorem", title: "CAP Theorem & Trade-offs", summary: "The CAP theorem states a distributed system can only guarantee two of three properties: Consistency (all nodes see the same data), Availability (every request gets a response), and Partition Tolerance (system works despite network splits). In practice, partition tolerance is mandatory, so you choose between CP (consistent but may reject requests) or AP (available but may serve stale data).",
        keyPoints: ["CP systems: PostgreSQL cluster, HBase, MongoDB (default) — prioritize correctness", "AP systems: Cassandra, DynamoDB, CouchDB — prioritize uptime", "Eventual consistency: data converges to consistent state given time", "Strong consistency: reads always return latest write (at cost of latency)", "PACELC extends CAP: during Partition choose A/C; Else choose Latency/Consistency"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Distributed System" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "Consistency" }, style: ns('#3b82f6') },
          { id: "3", position: { x: 200, y: 150 }, data: { label: "Availability" }, style: ns('#22c55e') },
          { id: "4", position: { x: 350, y: 150 }, data: { label: "Partition Tolerance" }, style: ns('#ef4444') },
          { id: "5", position: { x: 200, y: 280 }, data: { label: "Pick 2 (P is mandatory)" }, style: ns('#f59e0b') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "1", target: "4", animated: true, style: { stroke: '#ef4444', strokeWidth: 2 } },
          { id: "e4", source: "2", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e5", source: "3", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e6", source: "4", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
      {
        id: "microservices", title: "Microservices Architecture", summary: "Microservices decompose a monolith into independently deployable services, each owning its own database and business logic. Services communicate via REST, gRPC, or async messaging. Benefits include independent scaling and deployment. Challenges include distributed transactions (Saga pattern), service discovery, and operational complexity.",
        keyPoints: ["Each microservice owns its data store — no shared databases", "API Gateway acts as single entry point for routing and auth", "Saga pattern coordinates distributed transactions across services", "Service mesh (Istio) handles encryption, retries, and observability", "Circuit breakers (Hystrix) prevent cascading failures"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "API Gateway" }, style: ns('#06b6d4') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "User Service + DB" }, style: ns('#22c55e') },
          { id: "3", position: { x: 200, y: 150 }, data: { label: "Order Service + DB" }, style: ns('#f59e0b') },
          { id: "4", position: { x: 350, y: 150 }, data: { label: "Payment Service + DB" }, style: ns('#ef4444') },
          { id: "5", position: { x: 200, y: 280 }, data: { label: "Message Broker (Events)" }, style: ns('#8b5cf6') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e3", source: "1", target: "4", animated: true, style: { stroke: '#ef4444', strokeWidth: 2 } },
          { id: "e4", source: "2", target: "5", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
          { id: "e5", source: "3", target: "5", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
        ],
      },
    ]
  },
  {
    id: "ai", title: "AI Engineering", color: "#ec4899",
    topics: [
      {
        id: "llm-arch", title: "LLM Architecture & Transformers", summary: "Large Language Models are built on the Transformer architecture, which uses self-attention mechanisms to process all input tokens in parallel (unlike sequential RNNs). The attention mechanism computes Query-Key-Value matrices to determine which tokens are most relevant to each other, enabling the model to capture long-range dependencies in text.",
        keyPoints: ["Self-attention computes relevance scores between all token pairs", "Multi-head attention runs multiple attention computations in parallel", "Positional encoding adds sequence order information to embeddings", "GPT-style models are decoder-only; BERT is encoder-only", "Context windows limit total input+output tokens (e.g., 128K for GPT-4)"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Input Text Tokens" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 200, y: 130 }, data: { label: "Embedding + Positional Encoding" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 200, y: 230 }, data: { label: "Multi-Head Self-Attention" }, style: ns('#8b5cf6') },
          { id: "4", position: { x: 200, y: 330 }, data: { label: "Feed-Forward Layers (x N)" }, style: ns('#f59e0b') },
          { id: "5", position: { x: 200, y: 430 }, data: { label: "Output Prediction (Next Token)" }, style: ns('#22c55e') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e3", source: "3", target: "4", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e4", source: "4", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
      {
        id: "rag", title: "RAG (Retrieval-Augmented Generation)", summary: "RAG combines retrieval systems with generative models to provide factual, up-to-date responses. The process: (1) User query is converted to an embedding vector, (2) Similar documents are retrieved from a vector database, (3) Retrieved context is injected into the LLM prompt, (4) LLM generates an answer grounded in the retrieved facts.",
        keyPoints: ["Chunking: Documents are split into overlapping segments (500-1000 tokens)", "Embedding models (text-embedding-ada-002) convert text into dense vectors", "Vector DBs (Pinecone, Weaviate) enable fast similarity search via ANN algorithms", "Top-K retrieval: Fetch K most similar chunks to the query", "Prompt template injects retrieved context before the user question"],
        nodes: [
          { id: "1", position: { x: 50, y: 80 }, data: { label: "User Question" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 250, y: 30 }, data: { label: "Embedding Model" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 450, y: 80 }, data: { label: "Vector DB Search" }, style: ns('#22c55e') },
          { id: "4", position: { x: 250, y: 180 }, data: { label: "Context + Prompt Assembly" }, style: ns('#f59e0b') },
          { id: "5", position: { x: 250, y: 280 }, data: { label: "LLM Generates Answer" }, style: ns('#8b5cf6') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "3", target: "4", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e4", source: "1", target: "4", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e5", source: "4", target: "5", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
        ],
      },
      {
        id: "fine-tuning", title: "Fine-Tuning & LoRA", summary: "Fine-tuning adapts a pre-trained model to specific tasks or domains. Full fine-tuning updates all parameters (expensive). LoRA (Low-Rank Adaptation) freezes original weights and trains small rank decomposition matrices, reducing trainable parameters by 100x. QLoRA further reduces memory by quantizing the base model to 4-bit precision.",
        keyPoints: ["Full fine-tuning: updates all billions of parameters (requires multiple GPUs)", "LoRA: adds small trainable matrices (rank 8-64) to attention layers only", "QLoRA: 4-bit quantized base + LoRA adapters = fine-tune on single GPU", "Training data format: instruction/input/output pairs (JSONL)", "Evaluation metrics: perplexity, BLEU/ROUGE scores, human preference"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Pre-trained Base Model" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "Full Fine-Tune ($$$)" }, style: ns('#ef4444') },
          { id: "3", position: { x: 350, y: 150 }, data: { label: "LoRA Adapters (Efficient)" }, style: ns('#22c55e') },
          { id: "4", position: { x: 200, y: 280 }, data: { label: "Domain-Specific Model" }, style: ns('#06b6d4') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#ef4444', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e4", source: "3", target: "4", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
    ]
  },
  {
    id: "dotnet", title: ".NET / C# Development", color: "#a855f7",
    topics: [
      {
        id: "aspnet-pipeline", title: "ASP.NET Core Request Pipeline", summary: "The ASP.NET Core middleware pipeline processes HTTP requests through a chain of middleware components. Each middleware can perform logic before and after calling next(), creating a Russian-Doll pattern. Built-in middleware handles routing, authentication, authorization, CORS, static files, and exception handling in a specific order.",
        keyPoints: ["Middleware order matters: Auth before Authorization before Endpoints", "app.Use() adds custom middleware; app.Map() branches the pipeline", "Exception middleware should be first to catch errors from all downstream middleware", "Endpoint routing maps URLs to controller actions or minimal API handlers", "Filters (Action, Result, Exception) provide controller-level pipeline hooks"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "HTTP Request" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 200, y: 120 }, data: { label: "Exception Handler" }, style: ns('#ef4444') },
          { id: "3", position: { x: 200, y: 210 }, data: { label: "Authentication" }, style: ns('#06b6d4') },
          { id: "4", position: { x: 200, y: 300 }, data: { label: "Authorization" }, style: ns('#f59e0b') },
          { id: "5", position: { x: 200, y: 390 }, data: { label: "Controller / Endpoint" }, style: ns('#22c55e') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e3", source: "3", target: "4", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e4", source: "4", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
      {
        id: "ef-core", title: "Entity Framework Core", summary: "EF Core is an ORM that maps C# classes to database tables. It supports Code-First (generate DB from models) and Database-First approaches. Key features include LINQ queries, change tracking, migrations, lazy/eager/explicit loading, and raw SQL fallback. Performance tuning involves AsNoTracking(), compiled queries, and batching.",
        keyPoints: ["DbContext is the unit of work — tracks entity changes automatically", "AsNoTracking() skips change tracking for read-only queries (faster)", "Include() for eager loading prevents N+1 query problems", "Migrations version-control your database schema changes", "Use .AsSplitQuery() for complex includes to avoid cartesian explosion"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "C# Entity Classes" }, style: ns('#a855f7') },
          { id: "2", position: { x: 200, y: 130 }, data: { label: "DbContext + LINQ" }, style: ns('#06b6d4') },
          { id: "3", position: { x: 50, y: 230 }, data: { label: "Change Tracker" }, style: ns('#f59e0b') },
          { id: "4", position: { x: 350, y: 230 }, data: { label: "Migrations" }, style: ns('#22c55e') },
          { id: "5", position: { x: 200, y: 330 }, data: { label: "SQL Database" }, style: ns('#3b82f6') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e2", source: "2", target: "3", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e4", source: "3", target: "5", animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
          { id: "e5", source: "4", target: "5", animated: true, style: { stroke: '#3b82f6', strokeWidth: 2 } },
        ],
      },
      {
        id: "di-lifetime", title: "Dependency Injection & Lifetimes", summary: "ASP.NET Core has built-in DI container supporting three lifetimes: Transient (new instance per request), Scoped (one instance per HTTP request), and Singleton (one instance for app lifetime). Constructor injection is standard. Common pitfall: injecting Scoped services into Singletons causes captive dependency bugs.",
        keyPoints: ["Transient: new instance every time resolved (lightweight stateless services)", "Scoped: one instance per HTTP request (DbContext, unit-of-work)", "Singleton: one instance shared app-wide (config, caching, HTTP clients)", "Never inject Scoped into Singleton — creates captive dependency", "Use IServiceScopeFactory to create scoped services inside singletons"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "DI Container" }, style: ns('#94a3b8') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "Transient (per resolve)" }, style: ns('#22c55e') },
          { id: "3", position: { x: 200, y: 150 }, data: { label: "Scoped (per request)" }, style: ns('#06b6d4') },
          { id: "4", position: { x: 350, y: 150 }, data: { label: "Singleton (app lifetime)" }, style: ns('#f59e0b') },
          { id: "5", position: { x: 200, y: 280 }, data: { label: "Constructor Injection" }, style: ns('#8b5cf6') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e3", source: "1", target: "4", animated: true, style: { stroke: '#f59e0b', strokeWidth: 2 } },
          { id: "e4", source: "2", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e5", source: "3", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e6", source: "4", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
    ]
  },
  {
    id: "python", title: "Python Development", color: "#eab308",
    topics: [
      {
        id: "python-core", title: "Python Core Concepts", summary: "Python is a dynamically-typed, interpreted language with garbage collection. Key concepts include generator functions (yield for lazy evaluation), decorators (function wrappers), context managers (with statement for resource management), list comprehensions, and the Global Interpreter Lock (GIL) which limits true thread parallelism in CPython.",
        keyPoints: ["GIL prevents true parallel threads — use multiprocessing for CPU-bound tasks", "Generators use yield to produce items lazily, saving memory", "Decorators wrap functions to add behavior (logging, timing, auth)", "Context managers (with) ensure cleanup (file close, DB disconnect)", "List comprehensions are 20-30% faster than equivalent for-loop + append"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Python Runtime (CPython)" }, style: ns('#eab308') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "GIL (Thread Lock)" }, style: ns('#ef4444') },
          { id: "3", position: { x: 350, y: 150 }, data: { label: "Garbage Collector" }, style: ns('#22c55e') },
          { id: "4", position: { x: 50, y: 270 }, data: { label: "Generators & Iterators" }, style: ns('#06b6d4') },
          { id: "5", position: { x: 350, y: 270 }, data: { label: "Decorators & Metaclasses" }, style: ns('#8b5cf6') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#ef4444', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e3", source: "2", target: "4", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e4", source: "3", target: "5", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
        ],
      },
      {
        id: "python-web", title: "Python Web Frameworks", summary: "Django is a batteries-included framework with ORM, admin panel, auth, and templating built-in — ideal for large applications. Flask is a micro-framework giving you routing and request handling, with everything else as extensions. FastAPI is the modern choice for API development with automatic OpenAPI docs, Pydantic validation, and native async/await support.",
        keyPoints: ["Django: Full-stack, opinionated, built-in admin, ORM, auth system", "Flask: Minimal core, add extensions as needed (SQLAlchemy, Flask-Login)", "FastAPI: Async-first, Pydantic models for request/response validation", "FastAPI auto-generates OpenAPI/Swagger documentation from type hints", "Use Django for monoliths, Flask for microservices, FastAPI for APIs"],
        nodes: [
          { id: "1", position: { x: 200, y: 30 }, data: { label: "Python Web App" }, style: ns('#eab308') },
          { id: "2", position: { x: 50, y: 150 }, data: { label: "Django (Full Stack)" }, style: ns('#22c55e') },
          { id: "3", position: { x: 200, y: 150 }, data: { label: "Flask (Micro)" }, style: ns('#06b6d4') },
          { id: "4", position: { x: 350, y: 150 }, data: { label: "FastAPI (Modern)" }, style: ns('#8b5cf6') },
          { id: "5", position: { x: 200, y: 280 }, data: { label: "WSGI / ASGI Server" }, style: ns('#94a3b8') },
        ],
        edges: [
          { id: "e1", source: "1", target: "2", animated: true, style: { stroke: '#22c55e', strokeWidth: 2 } },
          { id: "e2", source: "1", target: "3", animated: true, style: { stroke: '#06b6d4', strokeWidth: 2 } },
          { id: "e3", source: "1", target: "4", animated: true, style: { stroke: '#8b5cf6', strokeWidth: 2 } },
          { id: "e4", source: "2", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e5", source: "3", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
          { id: "e6", source: "4", target: "5", animated: true, style: { stroke: '#475569', strokeWidth: 2 } },
        ],
      },
    ]
  },
];
