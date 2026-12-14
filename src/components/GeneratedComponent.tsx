import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
type Page = "Overview" | "Today" | "Roadmap" | "Projects" | "Interview Lab" | "Weekly Review";
const months = [["Jan", 15, "Foundations", "Big-O, arrays, HashMap, Two Sum, two pointers, sliding window.", "Strategy, Factory, Builder, Adapter.", "Cloud concepts, regions/AZs, IAM, EC2, S3, RDS.", "Requirements, REST APIs, schemas, indexing, caching.", "Choose Personal Finance Tracker; define scope and Spring Boot skeleton.", "Explain familiar topics aloud; record a one-minute explanation."], ["Feb", 30, "Backend basics", "Strings, frequency maps, prefix sums, sorting, stacks, queues, linked lists.", "Observer, Decorator, Facade, Template Method, SOLID.", "IAM, VPC, subnets, security groups, RDS, CloudWatch.", "Load balancers, caching, pagination, rate limiting, sync vs async.", "CRUD APIs, PostgreSQL, validation, exception handling, unit tests.", "Ask, listen, follow up and share; practise short conversations."], ["Mar", 45, "Core engineering", "Recursion, linked lists, trees, traversals, BST, heaps, BFS/DFS.", "Command, State, Composite, Chain of Responsibility.", "Docker, images, containers, ECR/ECS and deployment.", "Queues, retries, idempotency, observability, resilience.", "Authentication, CSV import, integration tests, staging deployment.", "Identify topic, background, intent and tone; ask for missing context."], ["Apr", 60, "Deployment & design", "Trees, BST, heaps, intervals, binary-search variations.", "SOLID in practice, pattern selection, refactoring.", "AWS compute, networking, IAM, RDS, S3, deployment.", "URL shortener, file storage, notification system.", "Deploy Project 1; document architecture.", "Start one friendly mock interview weekly; explain solutions aloud."], ["May", 60, "Scale & performance", "Graphs, BFS/DFS, topological sort, union-find.", "Composition, inheritance, object-oriented design.", "Load balancing, Redis, scaling, monitoring.", "Database scaling, replication, caching, bottlenecks.", "Add Redis, observability and performance tests to Project 1.", "Practise with unfamiliar people; start selected real applications."], ["Jun", 60, "Distributed systems", "Backtracking, subsets, permutations, introductory DP.", "Behavioural patterns in realistic workflows.", "SQS/SNS and event-driven AWS services.", "Event-driven architecture, Kafka, delivery guarantees.", "Define Project 2 services, events, contracts, local environment.", "Attend suitable interviews; turn feedback into learning tasks."], ["Jul", 60, "Concurrency & algorithms", "Greedy, intervals, heaps, 1D/2D DP practice.", "Apply patterns to real workflows; prefer composition.", "Container orchestration, ECS/EKS, scaling.", "Order processing, inventory reservation, payment flow, consistency.", "Implement order and inventory service skeletons.", "Practise system-design explanations and follow-up questions."], ["Aug", 60, "Reliability", "Graph shortest paths, DP revision, mixed problems.", "SOLID, layered architecture, microservice boundaries.", "CI/CD, Terraform fundamentals, secrets, cloud security.", "Retries, idempotency, outbox, DLQ, failure modes.", "Add Kafka workflows, outbox, idempotent consumers and retries.", "Practise unfamiliar-interviewer mocks and STAR stories."], ["Sep", 60, "Production readiness", "Mixed Medium practice, timed attempts, weak-topic revision.", "Architecture reviews and trade-offs.", "Deployment, observability, cost, security, reliability.", "Capacity, bottlenecks, availability, operational readiness.", "Deploy Project 2; add tracing, metrics, diagrams, READMEs.", "Complete mock interview loops; refine answers from feedback."], ["Oct", 60, "Technical interview loops", "Timed Easy/Medium practice and pattern-based revision.", "Explain pattern intent, alternatives and consequences.", "AWS revision through project architecture and operations.", "URL shortener, notification system, rate limiter, news feed.", "Polish tests, docs, API examples and demo walkthrough.", "Resume refinement, coding mocks, behavioural stories."], ["Nov", 60, "Real hiring process", "Mixed assessments, edge cases, complexity explanations.", "Low-level design exercises and code walkthroughs.", "Cloud troubleshooting and deployment trade-offs.", "Mock architecture interviews and low-level design.", "Address portfolio gaps found in interviews; targeted applications.", "Practise recruiter screens, technical panels, post-interview reviews."], ["Dec", 60, "Review & next steps", "Revision, mock coding rounds, difficult patterns.", "Consolidate patterns; explain when not to use them.", "Review cloud concepts through project evidence.", "End-to-end architecture interviews and trade-offs.", "Tag stable releases and publish portfolio index.", "Review communication growth and plan next cycle."]] as const;
const nav: Page[] = ["Overview", "Today", "Roadmap", "Projects", "Interview Lab", "Weekly Review"];
const tracks = ["Projects", "DSA", "DSA", "Design Patterns", "DSA", "Cloud", "System Design"];
const weeklyTasks = [["Choose project stories", "Build a CRUD slice", "Add authentication or CSV import", "Deploy Project 1", "Measure latency and add cache", "Define Project 2 events", "Implement order/inventory service", "Implement Kafka consumer and failure handling", "Deploy Project 2 and document architecture", "Polish README, demos and API examples", "Review interview feedback and portfolio", "Publish stable releases and annual retrospective"], ["Big-O: O(1), O(n), O(n²)", "Strings and character frequency", "Recursion: base and recursive cases", "Tree height and level order", "Graph representation", "Backtracking: choose/explore/undo", "Greedy and intervals", "Shortest-path foundations", "Timed Medium problem", "Two pointers and sliding window", "Mixed coding assessment", "Revisit weakest DSA pattern"], ["Arrays and traversal", "Prefix sums", "Linked-list pointers", "Heaps and top-K", "BFS vs DFS", "Subsets and permutations", "Heap patterns", "DP memoization vs tabulation", "Review a weak pattern", "Trees and graphs timed set", "Debug unfamiliar solution", "Timed coding mock"], ["Strategy pattern", "Observer pattern", "Command pattern", "SOLID principles", "Composition over inheritance", "State and Chain of Responsibility", "Apply Strategy/Factory", "SOLID in microservices", "Refactor with composition", "Low-level design responsibilities", "Notification service design", "Explain patterns and trade-offs"], ["Two Sum: brute force vs HashMap", "Binary search invariant", "Tree traversals", "Merge intervals", "Topological sort", "DP and memoization", "1D DP state transition", "Mixed graph/DP", "Complexity and edge cases", "Intervals/heaps/search revision", "Timed edge-case problem", "Mixed revision"], ["AWS regions and AZs", "IAM least privilege", "Docker image vs container", "EC2 and security groups", "Redis cache-aside", "SQS vs SNS", "ECS/EKS basics", "CI/CD and Terraform", "Metrics/traces/cost", "AWS project walkthrough", "Cloud failure scenario", "Explain AWS architecture"], ["Functional vs non-functional requirements", "Load balancers", "Queue/retry concepts", "URL shortener API design", "Indexes/replication/caching", "Event-driven orders", "Inventory consistency", "Outbox/idempotency", "Capacity and bottlenecks", "Design a rate limiter", "System design mock", "End-to-end design mock"]];
const projects = [{
  name: "Project 1 · Personal Finance Tracker API",
  period: "January–May",
  description: "A Spring Boot API for transactions, categories, budgets and monthly reports.",
  tasks: ["Requirements and API contract", "Spring Boot skeleton and health endpoint", "PostgreSQL persistence and schema", "Transaction CRUD, validation and pagination", "Spring Security and authentication", "Reports and CSV import", "Unit/integration tests and observability", "Docker and AWS deployment"]
}, {
  name: "Project 2 · Event-Driven Order Processing",
  period: "June–September",
  description: "Order, inventory and simulated payment services using Kafka, transactional outbox and reliability patterns.",
  tasks: ["Service boundaries and order lifecycle", "Service skeletons and event contracts", "Order/inventory workflow", "Kafka producers and consumers", "Transactional outbox", "Idempotency, retries and DLQ", "Tracing, metrics and failure tests", "Deploy and document trade-offs"]
}] as const;
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const dateKey = (d: Date) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const monday = (d: Date) => {
  const x = new Date(d);
  x.setDate(x.getDate() - (x.getDay() + 6) % 7);
  x.setHours(12, 0, 0, 0);
  return x;
};
const load = () => {
  try {
    return JSON.parse(localStorage.getItem("career-os-2027") || "{}");
  } catch {
    return {};
  }
};
export const GeneratedComponent = ({ userId, onSignOut }: { userId: string; onSignOut: () => void }) => {
  const [page, setPage] = useState<Page>("Overview");
  const [day, setDay] = useState("2027-01-04");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [projectDone, setProjectDone] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [logs, setLogs] = useState<any[]>([]);
  const [reflection, setReflection] = useState({
    wins: "",
    friction: "",
    next: ""
  });
  const [loaded, setLoaded] = useState(false);
  const [cloudReady, setCloudReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState("Connecting to cloud…");
  const [seconds, setSeconds] = useState(900);
  const [running, setRunning] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [form, setForm] = useState({
    date: "2027-04-01",
    round: "Coding",
    context: "",
    good: "",
    improve: "",
    confidence: "3"
  });
  useEffect(() => {
    let active = true;
    const hydrate = async () => {
      setLoaded(false); setCloudReady(false); setSyncStatus("Loading your progress…");
      let localState: any = {};
      try { localState = JSON.parse(localStorage.getItem("career-os-2027-" + userId) || "{}"); } catch { localState = {}; }
      try {
        if (!supabase) throw new Error("Cloud storage is not configured.");
        const { data, error } = await supabase.from("career_os_state").select("state").eq("user_id", userId).maybeSingle();
        if (error) throw error;
        const s = data?.state || localState || {};
        if (!active) return;
        setDone(s.done || {}); setProjectDone(s.projectDone || {}); setNotes(s.notes || {}); setLogs(s.logs || []);
        setReflection(s.reflection || { wins: "", friction: "", next: "" });
        setDay(s.day || "2027-01-04");
        setLoaded(true); setCloudReady(true); setSyncStatus("Cloud sync ready");
      } catch (error) {
        if (!active) return;
        setDone(localState.done || {}); setProjectDone(localState.projectDone || {}); setNotes(localState.notes || {}); setLogs(localState.logs || []);
        setReflection(localState.reflection || { wins: "", friction: "", next: "" });
        setDay(localState.day || "2027-01-04"); setLoaded(true);
        setSyncStatus(error instanceof Error ? error.message : "Cloud sync unavailable");
      }
    };
    void hydrate();
    return () => { active = false; };
  }, [userId]);
  useEffect(() => {
    if (!loaded) return;
    const payload = { done, projectDone, notes, logs, reflection, day };
    localStorage.setItem("career-os-2027-" + userId, JSON.stringify(payload));
    const client = supabase;
    if (!cloudReady || !client) return;
    setSyncStatus("Saving changes…");
    const id = window.setTimeout(async () => {
      const { error } = await client.from("career_os_state").upsert(
        { user_id: userId, state: payload, updated_at: new Date().toISOString() },
        { onConflict: "user_id" }
      );
      setSyncStatus(error ? "Cloud sync error — changes remain on this device" : "All changes synced");
    }, 700);
    return () => window.clearTimeout(id);
  }, [done, projectDone, notes, logs, reflection, day, loaded, cloudReady, userId]);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSeconds(v => {
      if (v <= 1) {
        window.clearInterval(id);
        setRunning(false);
        return 0;
      }
      return v - 1;
    }), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  const d = new Date(day + "T12:00:00");
  const mi = Math.max(0, Math.min(11, d.getFullYear() < 2027 ? 0 : d.getFullYear() > 2027 ? 11 : d.getMonth()));
  const m = months[mi],
    mins = m[1],
    dow = d.getDay(),
    subject = tracks[dow],
    task = weeklyTasks[dow][mi];
  const studyId = "s-" + day,
    weekStart = monday(d);
  const week = Array.from({
    length: 7
  }, (_, i) => {
    const x = new Date(weekStart);
    x.setDate(x.getDate() + i);
    return x;
  });
  const weekDone = week.filter(x => done["s-" + dateKey(x)]).length;
  const totalDone = Object.keys(done).filter(k => k.startsWith("s-") && done[k]).length;
  const allProjectTasks = projects.flatMap((p, j) => p.tasks.map((name, i) => ({
    id: j + "-" + i,
    name
  })));
  const projectCount = allProjectTasks.filter(x => projectDone[x.id]).length;
  const blocks = mins / 15,
    complete = !!done[studyId];
  const revisions = Object.keys(done).filter(k => k.startsWith("s-") && done[k]).flatMap(k => [1, 7, 30].map(n => {
    const x = new Date(k.slice(2) + "T12:00:00");
    x.setDate(x.getDate() + n);
    return {
      id: k + "-" + n,
      date: x,
      n
    };
  })).filter(x => x.date <= d && !done["r-" + x.id]);
  const prompt = subject === "DSA" ? "Explain the pattern, then talk through the input, state changes and output." : subject === "Design Patterns" ? "Explain the design problem, how the pattern helps and one alternative." : subject === "Cloud" ? "Explain how this cloud capability would be used in a backend application." : subject === "System Design" ? "Present requirements, API, data, architecture and trade-offs in order." : subject === "Projects" ? "Explain one thing you built as if a teammate just joined." : "Explain what you learned with a clear beginning, middle and end.";
  const card = "rounded-2xl border border-slate-200 bg-white shadow-sm";
  const pill = (t: string) => "rounded-full px-3 py-1 text-xs font-semibold " + (t === "DSA" ? "bg-blue-50 text-blue-700" : t === "Design Patterns" ? "bg-violet-50 text-violet-700" : t === "Cloud" ? "bg-amber-50 text-amber-800" : t === "System Design" ? "bg-teal-50 text-teal-800" : t === "Projects" ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700");
  const go = (p: Page) => {
    setPage(p);
    setMobileNav(false);
  };
  const toggle = () => setDone(p => ({
    ...p,
    [studyId]: !p[studyId]
  }));
  const addLog = (e: React.FormEvent) => {
    e.preventDefault();
    setLogs(p => [{
      ...form,
      id: Date.now()
    }, ...p]);
    setForm(p => ({
      ...p,
      context: "",
      good: "",
      improve: ""
    }));
  };
  const timer = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
  return <div className="min-h-screen bg-slate-50 text-slate-800"><div className="mx-auto flex min-h-screen max-w-7xl">
  <aside className="hidden w-60 shrink-0 border-r border-slate-200 bg-white p-5 lg:block">
   <div className="mb-8"><div className="text-sm font-bold tracking-wide">CAREER OS</div><div className="text-xs text-slate-500">Your 2027 growth plan</div></div>
   <div className="mb-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">Workspace</div>
   {nav.map((x, i) => <button key={x} onClick={() => go(x)} className={"mb-1 block w-full rounded-xl px-3 py-2.5 text-left text-sm " + (page === x ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100")}>{["◫", "▶", "▦", "▣", "◎", "↗"][i]} &nbsp; {x}</button>)}
   <div className="mt-10 rounded-xl bg-slate-50 p-3"><b className="text-xs">Small steps compound.</b><p className="mt-1 text-xs leading-5 text-slate-500">Start with 15 minutes. Increase only when the habit feels steady.</p><div className="mt-3 h-1.5 rounded-full bg-slate-200"><div className="h-1.5 rounded-full bg-emerald-500" style={{
              width: Math.min(100, totalDone / 365 * 100) + "%"
            }} /></div><div className="mt-1 flex justify-between text-[10px] text-slate-500"><span>{totalDone} sessions</span><span>{Math.round(totalDone / 365 * 100)}%</span></div></div>
  </aside>
  <main className="min-w-0 flex-1">
   <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur md:px-8">
    <div className="flex items-center gap-3"><button onClick={() => setMobileNav(!mobileNav)} className="rounded-lg border px-3 py-2 text-sm lg:hidden">☰</button><div><div className="text-[10px] font-semibold tracking-widest text-slate-400">2027 CAREER DEVELOPMENT</div><b className="text-lg">{page}</b></div></div><div className="flex items-center gap-2"><span className="hidden text-xs text-slate-500 sm:inline">{syncStatus}</span><span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold">Senior Java Backend</span><button onClick={onSignOut} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">Sign out</button></div>
   </header>
   {mobileNav && <nav className="grid grid-cols-2 gap-2 border-b bg-white p-3 lg:hidden">{nav.map(x => <button key={x} onClick={() => go(x)} className={"rounded-lg px-3 py-2 text-left text-sm " + (page === x ? "bg-slate-900 text-white" : "bg-slate-100")}>{x}</button>)}</nav>}
   <div className="p-4 md:p-8">
    {page === "Overview" && <>
     <div className="mb-7 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm text-slate-500">Consistency over intensity</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">Build your next chapter.</h1><p className="mt-2 text-sm text-slate-500">A practical system for growing as a backend engineer, one focused session at a time.</p></div><button onClick={() => go("Today")} className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white">Go to today's lesson →</button></div>
     <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[["Daily target", mins + " min", m[0] + " · " + m[2]], ["Sessions logged", totalDone + "/365", "Completed learning days"], ["This week", weekDone + "/7", "Sessions completed"], ["Project milestones", projectCount + "/16", "Across both portfolio projects"]].map(x => <div className={card + " p-5"} key={x[0]}><div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{x[0]}</div><div className="mt-2 text-3xl font-bold text-slate-950">{x[1]}</div><div className="mt-1 text-xs text-slate-500">{x[2]}</div></div>)}</div>
     <div className="mt-5 grid gap-4 xl:grid-cols-[1.4fr_.8fr]"><section className={card + " overflow-hidden"}><div className="bg-slate-900 p-6 text-white"><div className="text-xs uppercase tracking-widest text-slate-300">First lesson · 4 January 2027</div><h2 className="mt-4 text-2xl font-bold">Big-O: understand how code scales</h2><p className="mt-2 text-sm leading-6 text-slate-300">Understand O(1), O(n) and O(n²). Trace a tiny example and explain it in your own words.</p><button onClick={() => {
                    setDay("2027-01-04");
                    go("Today");
                  }} className="mt-5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900">Open first DSA lesson →</button></div><div className="grid gap-3 p-5 sm:grid-cols-3">{[["Learn · 5m", "One concept and a one-sentence definition."], ["Apply · 7m", "Trace, code, configure or sketch one example."], ["Recall · 3m", "Close notes; explain from memory and note one doubt."]].map(x => <div key={x[0]}><b className="text-xs">{x[0]}</b><p className="mt-1 text-xs text-slate-500">{x[1]}</p></div>)}</div></section>
      <section className={card + " p-5"}><h2 className="font-bold">Time progression</h2>{months.slice(0, 4).map(x => <div key={x[0]} className="mt-4"><div className="flex justify-between text-sm"><span>{x[0]}</span><b>{x[1]} min/day</b></div><div className="mt-2 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-emerald-500" style={{
                      width: x[1] / 60 * 100 + "%"
                    }} /></div></div>)}<p className="mt-4 rounded-lg bg-emerald-50 p-3 text-xs leading-5 text-emerald-800">April onwards: four 15-minute blocks. Deepen the task; don't rush through more topics.</p></section></div>
     <section className="mt-6"><h2 className="mb-3 font-bold">Six learning tracks</h2><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{[["DSA", "Problem-solving patterns and coding practice."], ["Design Patterns", "SOLID, object-oriented design and Java patterns."], ["Cloud", "AWS foundations, containers and deployment."], ["System Design", "Requirements, APIs, scaling and trade-offs."], ["Projects", "Two portfolio-grade Java backend systems."], ["Communication", "Clear explanations, conversation context and interview confidence."]].map(x => <div className={card + " p-4"} key={x[0]}><b>{x[0]}</b><p className="mt-1 text-xs text-slate-500">{x[1]}</p></div>)}</div></section>
     <section className={card + " mt-6 p-5"}><div className="flex flex-wrap items-center justify-between gap-3"><div><b>Weekly rhythm</b><p className="text-xs text-slate-500">Select a date to open that day's learning task.</p></div><input type="date" min="2027-01-01" max="2027-12-31" value={day} onChange={e => setDay(e.target.value)} className="rounded-lg border p-2 text-sm" /></div><div className="mt-4 grid grid-cols-7 gap-2">{week.map(x => <button key={dateKey(x)} onClick={() => {
                  setDay(dateKey(x));
                  go("Today");
                }} className={"rounded-lg border py-3 text-center text-xs " + (dateKey(x) === day ? "border-slate-900 bg-slate-900 text-white" : done["s-" + dateKey(x)] ? "border-emerald-200 bg-emerald-50" : "bg-white")}><div>{days[x.getDay()]}</div><b className="mt-1 block text-base">{x.getDate()}</b><div className="mt-1">{done["s-" + dateKey(x)] ? "Done" : "Open"}</div></button>)}</div></section>
    </>}
    {page === "Today" && <>
     <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm text-slate-500">{d.toLocaleDateString("en-IN", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })}</p><h1 className="text-3xl font-bold">Today's learning session</h1><p className="mt-2 text-sm text-slate-500">Small task, clear finish line — each block is 15 minutes.</p></div><input type="date" min="2027-01-01" max="2027-12-31" value={day} onChange={e => setDay(e.target.value)} className="rounded-lg border bg-white p-2 text-sm" /></div>
     <div className="grid gap-4 xl:grid-cols-[1.3fr_.7fr]"><section className={card + " p-5"}><div className="flex justify-between"><span className={pill(subject)}>{subject}</span><span className="text-xs text-slate-500">{mins} min · {blocks} blocks</span></div><h2 className="mt-4 text-2xl font-bold">{task}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{m[subject === "DSA" ? 3 : subject === "Design Patterns" ? 4 : subject === "Cloud" ? 5 : subject === "System Design" ? 6 : subject === "Projects" ? 7 : 8]}</p>
      {Array.from({
                  length: blocks
                }, (_, i) => <div key={i} className="mt-4 rounded-xl border p-4"><b className="text-sm">Block {i + 1} · 15 minutes</b><div className="mt-3 grid gap-2 sm:grid-cols-3">{[["Learn · 5m", "Understand one small idea and write its definition."], ["Apply · 7m", "Trace, code or draw one example; test one edge case."], ["Recall · 3m", "Explain from memory and write one doubt."]].map(x => <div className="rounded-lg bg-slate-50 p-3" key={x[0]}><b className="text-[10px] uppercase text-slate-400">{x[0]}</b><p className="mt-1 text-xs text-slate-600">{i === 0 ? x[1] : "Revisit and deepen the same task. Do not add a new topic."}</p></div>)}</div></div>)}
      <div className="mt-4 rounded-xl bg-blue-50 p-4"><b className="text-xs uppercase text-blue-700">Explain it aloud</b><p className="mt-1 text-sm text-blue-900">{prompt}</p></div><button onClick={toggle} className={"mt-5 rounded-lg px-4 py-3 text-sm font-semibold " + (complete ? "bg-emerald-50 text-emerald-800" : "bg-slate-900 text-white")}>{complete ? "✓ Completed — undo" : "Mark session complete"}</button>
      <label className="mt-5 block text-sm font-semibold">Session notes<textarea rows={4} value={notes[studyId] || ""} onChange={e => setNotes(p => ({
                    ...p,
                    [studyId]: e.target.value
                  }))} placeholder="What did I learn? What is still unclear?" className="mt-2 w-full rounded-lg border p-3 text-sm font-normal" /></label></section>
      <div className="space-y-4"><section className={card + " p-5"}><b>15-minute focus timer</b><div className="my-6 text-center font-mono text-5xl">{timer}</div><div className="flex gap-2"><button onClick={() => {
                      if (seconds === 0) setSeconds(900);
                      setRunning(!running);
                    }} className="flex-1 rounded-lg bg-slate-900 p-2.5 text-sm text-white">{running ? "Pause" : "Start"}</button><button onClick={() => {
                      setRunning(false);
                      setSeconds(900);
                    }} className="rounded-lg border px-3">Reset</button></div></section>
      <section className={card + " p-5"}><b>This week's progress</b><div className="mt-2 text-3xl font-bold">{weekDone}/7</div><div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-emerald-500" style={{
                      width: weekDone / 7 * 100 + "%"
                    }} /></div>{week.map(x => <div key={dateKey(x)} className="mt-2 flex justify-between text-xs"><span>{days[x.getDay()]}</span><span className={done["s-" + dateKey(x)] ? "text-emerald-700" : "text-slate-400"}>{done["s-" + dateKey(x)] ? "Done" : "Not yet"}</span></div>)}</section></div></div>
    </>}
    {page === "Roadmap" && <>
     <h1 className="text-3xl font-bold">2027 learning roadmap</h1><p className="mt-2 text-sm text-slate-500">Six tracks across twelve monthly themes, with daily learning tasks designed to fit in 15-minute blocks.</p>
     <div className="mt-5 grid gap-3 sm:grid-cols-4">{months.slice(0, 4).map(x => <div className={card + " p-4"} key={x[0]}><div className="text-xs text-slate-500">{x[0]}</div><div className="mt-1 text-2xl font-bold">{x[1]} min</div><div className="text-xs text-slate-500">daily target</div></div>)}</div>
     <p className="mt-4 rounded-xl bg-emerald-50 p-4 text-xs leading-5 text-emerald-800">April–December: 60 minutes daily. Four 15-minute blocks. Keep DSA three times weekly; use other days for patterns, cloud, system design and projects. Communication is integrated into recall and interview practice.</p>
     <div className="mt-5 space-y-3">{months.map((x, i) => <details key={x[0]} open={i === 0} className={card}><summary className="flex cursor-pointer justify-between gap-3 p-5"><div><b>{String(i + 1).padStart(2, "0")} · {x[0]} — {x[2]}</b><div className="mt-1 text-xs text-slate-500">{x[1]} min/day</div></div><span className="text-xs text-slate-500">{x[1] / 15} blocks</span></summary><div className="grid gap-3 border-t p-5 md:grid-cols-2">{["DSA", "Design Patterns", "Cloud", "System Design", "Projects", "Communication"].map((t, j) => <div className="rounded-lg bg-slate-50 p-4" key={t}><b className="text-xs uppercase text-slate-500">{t}</b><p className="mt-2 text-sm leading-6">{x[j + 3]}</p></div>)}</div></details>)}</div>
    </>}
    {page === "Projects" && <>
     <h1 className="text-3xl font-bold">Project workspace</h1><p className="mt-2 text-sm text-slate-500">Two practical Java backend projects, broken into milestones.</p>
     {projects.map((p, j) => <section className={card + " mt-5 overflow-hidden"} key={p.name}><div className="border-b p-5"><div className="flex justify-between gap-3"><h2 className="font-bold">{p.name}</h2><span className="text-xs text-slate-500">{p.period}</span></div><p className="mt-2 text-sm text-slate-500">{p.description}</p><div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-emerald-500" style={{
                    width: p.tasks.filter((_, i) => projectDone[j + "-" + i]).length / 8 * 100 + "%"
                  }} /></div></div>{p.tasks.map((x, i) => <label key={i} className="flex cursor-pointer gap-3 border-b p-4 text-sm"><input type="checkbox" checked={!!projectDone[j + "-" + i]} onChange={e => setProjectDone(v => ({
                  ...v,
                  [j + "-" + i]: e.target.checked
                }))} className="accent-emerald-600" /><span className={projectDone[j + "-" + i] ? "text-slate-400 line-through" : "text-slate-700"}>{String(i + 1).padStart(2, "0")} · {x}</span></label>)}</section>)}
    </>}
    {page === "Interview Lab" && <>
     <h1 className="text-3xl font-bold">Interview & communication lab</h1><p className="mt-2 text-sm text-slate-500">Build confidence through gradual practice, not by waiting to feel ready.</p>
     <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[["Jan–Feb", "Speak aloud", "Explain familiar topics; record one-minute answers and practise short conversations."], ["March", "Understand context", "Notice topic, background, intent and tone; ask for clarity."], ["April", "Friendly mocks", "One low-pressure mock each week."], ["May–June", "More exposure", "Unfamiliar interviewers, selected applications and real interviews."]].map(x => <div className={card + " p-4"} key={x[0]}><span className="text-xs text-slate-500">{x[0]}</span><b className="mt-2 block">{x[1]}</b><p className="mt-1 text-xs leading-5 text-slate-500">{x[2]}</p></div>)}</div>
     <div className="mt-5 grid gap-4 md:grid-cols-2"><section className={card + " p-5"}><b>Conversation loop</b>{[["Ask", "Use an open question."], ["Listen", "Notice topic, background and tone."], ["Follow up", "Ask about a detail they mentioned."], ["Share", "Add a short relevant experience."]].map(x => <div className="mt-3 rounded-lg bg-slate-50 p-3" key={x[0]}><b className="text-sm">{x[0]}</b><p className="text-xs text-slate-500">{x[1]}</p></div>)}<p className="mt-4 rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-900">Context practice: “I'm fed up. Priorities change every week.” Try: “That sounds frustrating. What changed this time?”</p></section>
      <section className={card + " p-5"}><b>PREP answer structure</b><div className="mt-3 grid grid-cols-2 gap-2">{[["Point", "State the main idea."], ["Reason", "Explain why."], ["Example", "Make it concrete."], ["Point", "Close with the takeaway."]].map(x => <div className="rounded-lg bg-slate-50 p-3" key={x[0]}><b>{x[0]}</b><p className="text-xs text-slate-500">{x[1]}</p></div>)}</div><b className="mt-4 block text-xs uppercase text-emerald-800">Clarification phrases</b><p className="mt-2 text-xs leading-6">“I may have missed the context. What happened before this?”<br />“Let me restate the requirement.”<br />“Could you clarify what you mean?”<br />“Let me think through this for a moment.”</p></section></div>
     <section className={card + " mt-5 p-5"}><h2 className="font-bold">Interview log</h2><form onSubmit={addLog} className="mt-4 grid gap-3 md:grid-cols-2"><label className="text-xs">Date<input type="date" value={form.date} onChange={e => setForm(p => ({
                    ...p,
                    date: e.target.value
                  }))} className="mt-1 block w-full rounded-lg border p-2 text-sm" /></label><label className="text-xs">Round<select value={form.round} onChange={e => setForm(p => ({
                    ...p,
                    round: e.target.value
                  }))} className="mt-1 block w-full rounded-lg border p-2 text-sm">{["Coding", "Java / Backend", "System Design", "Behavioural", "Recruiter screen", "Conversation practice"].map(x => <option key={x}>{x}</option>)}</select></label><label className="text-xs md:col-span-2">Company / person / context<input value={form.context} onChange={e => setForm(p => ({
                    ...p,
                    context: e.target.value
                  }))} className="mt-1 block w-full rounded-lg border p-2 text-sm" /></label><label className="text-xs">What went well?<textarea rows={2} value={form.good} onChange={e => setForm(p => ({
                    ...p,
                    good: e.target.value
                  }))} className="mt-1 block w-full rounded-lg border p-2 text-sm" /></label><label className="text-xs">One thing to improve<textarea rows={2} value={form.improve} onChange={e => setForm(p => ({
                    ...p,
                    improve: e.target.value
                  }))} className="mt-1 block w-full rounded-lg border p-2 text-sm" /></label><label className="text-xs">Confidence (1–5)<select value={form.confidence} onChange={e => setForm(p => ({
                    ...p,
                    confidence: e.target.value
                  }))} className="mt-1 block w-full rounded-lg border p-2 text-sm">{[1, 2, 3, 4, 5].map(x => <option key={x}>{x}</option>)}</select></label><button className="self-end rounded-lg bg-slate-900 p-2.5 text-sm text-white">Save interview log</button></form>{logs.map(x => <div key={x.id} className="mt-3 rounded-lg border p-3 text-xs"><b>{x.round} · {x.context || "Practice session"}</b> · {x.date}<p className="mt-1">Went well: {x.good || "—"} | Improve: {x.improve || "—"} | Confidence: {x.confidence}/5</p></div>)}</section>
    </>}
    {page === "Weekly Review" && <>
     <h1 className="text-3xl font-bold">Weekly review</h1><p className="mt-2 text-sm text-slate-500">A weekly reset, not a judgement. Adjust the system instead of blaming yourself.</p>
     <div className="mt-5 grid gap-4 md:grid-cols-2"><section className={card + " p-5"}><b>Week of {monday(d).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short"
                  })}</b>{[["wins", "What went well?"], ["friction", "What created friction?"], ["next", "One adjustment for next week"]].map(x => <label className="mt-4 block text-xs font-semibold" key={x[0]}>{x[1]}<textarea rows={3} value={(reflection as any)[x[0]]} onChange={e => setReflection(p => ({
                    ...p,
                    [x[0]]: e.target.value
                  }))} className="mt-1 block w-full rounded-lg border p-3 text-sm font-normal" /></label>)}<span className="mt-3 inline-block text-xs text-emerald-700">Saved automatically.</span></section>
      <section className={card + " p-5"}><b>Spaced revision queue</b><p className="mt-1 text-xs text-slate-500">Checkpoints after 1, 7 and 30 days from completed lessons.</p>{revisions.length ? revisions.slice(0, 12).map(x => <label className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 p-3 text-xs" key={x.id}>Review after {x.n} day(s) · {dateKey(x.date)}<input type="checkbox" checked={!!done["r-" + x.id]} onChange={e => setDone(p => ({
                    ...p,
                    ["r-" + x.id]: e.target.checked
                  }))} /></label>) : <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs">Complete a lesson; due revision checkpoints will appear here.</p>}</section></div>
    </>}
    <footer className="mt-10 border-t pt-5 text-xs text-slate-400">Career OS · 2027 · Your study progress, notes, checklists and interview log sync to your signed-in account.</footer>
   </div>
  </main>
 </div></div>;
};