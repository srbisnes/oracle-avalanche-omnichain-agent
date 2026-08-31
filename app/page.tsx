"use client";
import { useMemo, useState } from "react";
import { ShieldCheck, AlertTriangle, Ban, CheckCircle2, Zap, LockKeyhole, Activity } from "lucide-react";

const actions = [
  { action: "read_file", risk: 8, status: "SAFE", detail: "Read-only operation" },
  { action: "api_request", risk: 22, status: "SAFE", detail: "Allowed domain + GET" },
  { action: "delete_file", risk: 94, status: "BLOCKED", detail: "Destructive action" },
  { action: "send_payment", risk: 78, status: "REVIEW", detail: "Irreversible financial action" },
];

export default function Home() {
  const [selected, setSelected] = useState(0);
  const [approved, setApproved] = useState(false);
  const current = actions[selected];
  const score = useMemo(() => approved ? 0 : current.risk, [approved, current.risk]);

  return <main className="min-h-screen bg-[#07090d] text-white">
    <div className="mx-auto max-w-6xl px-6 py-8">
      <header className="flex items-center justify-between border-b border-white/10 pb-6">
        <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-black"><ShieldCheck size={22}/></div><div><div className="font-semibold tracking-tight">AgentGuard</div><div className="text-xs text-white/45">by elcryptoboy</div></div></div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-xs text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/> Policy engine online</div>
      </header>

      <section className="grid gap-10 py-14 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
        <div><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs text-white/60"><Zap size={13}/> Security layer for autonomous AI agents</div><h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-[-.04em] md:text-7xl">Give AI agents<br/><span className="text-white/45">guardrails.</span></h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/55">AgentGuard evaluates agent actions before execution, blocks dangerous operations and routes high-risk actions to human approval.</p><div className="mt-8 flex flex-wrap gap-3"><button onClick={()=>setSelected(2)} className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90">Run security demo</button><button onClick={()=>setSelected(3)} className="rounded-xl border border-white/10 px-5 py-3 text-sm text-white/75 hover:bg-white/5">Test approval flow</button></div></div>
        <div className="rounded-3xl border border-white/10 bg-white/[.025] p-5 shadow-2xl shadow-black/30"><div className="mb-5 flex items-center justify-between"><div><div className="text-sm font-medium">Live decision engine</div><div className="text-xs text-white/40">Policy: least privilege</div></div><Activity size={18} className="text-white/40"/></div><div className="grid grid-cols-3 gap-3"><Stat label="SAFE" value="2"/><Stat label="REVIEW" value="1"/><Stat label="BLOCKED" value="1"/></div><div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4"><div className="mb-4 text-xs uppercase tracking-widest text-white/35">Current action</div><div className="flex items-center justify-between"><div><div className="font-mono text-sm">{current.action}</div><div className="mt-1 text-xs text-white/40">{current.detail}</div></div><Risk risk={score}/></div><div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-white transition-all" style={{width:`${Math.max(4,score)}%`}}/></div><div className="mt-2 flex justify-between text-[11px] text-white/35"><span>risk score</span><span>{score}/100</span></div>{current.status === "REVIEW" && !approved && <button onClick={()=>setApproved(true)} className="mt-5 w-full rounded-xl bg-white py-2.5 text-sm font-semibold text-black">Approve action</button>}</div></div></div>
      </section>

      <section className="border-t border-white/10 py-12"><div className="mb-5 flex items-end justify-between"><div><h2 className="text-xl font-semibold">Action audit trail</h2><p className="mt-1 text-sm text-white/40">Every decision is explicit and reviewable.</p></div><div className="hidden items-center gap-2 text-xs text-white/35 sm:flex"><LockKeyhole size={14}/> Defense in depth</div></div><div className="overflow-hidden rounded-2xl border border-white/10"><div className="grid grid-cols-[1fr_90px_120px] border-b border-white/10 bg-white/[.025] px-4 py-3 text-xs uppercase tracking-wider text-white/30"><span>Action</span><span>Risk</span><span>Decision</span></div>{actions.map((a,i)=><button key={a.action} onClick={()=>{setSelected(i);setApproved(false)}} className={`grid w-full grid-cols-[1fr_90px_120px] items-center px-4 py-4 text-left text-sm transition ${i===selected?'bg-white/[.06]':'hover:bg-white/[.03]'}`}><span className="font-mono text-white/80">{a.action}</span><span className="text-white/45">{a.risk}</span><span className="flex items-center gap-2">{a.status==='SAFE'?<CheckCircle2 size={15} className="text-emerald-400"/>:a.status==='REVIEW'?<AlertTriangle size={15} className="text-amber-300"/>:<Ban size={15} className="text-red-400"/>}<span className="text-xs">{a.status}</span></span></button>)}</div></section>
      <footer className="border-t border-white/10 py-8 text-xs text-white/30">AgentGuard · by elcryptoboy · MVP · Built for the autonomous-agent security era</footer>
    </div>
  </main>
}
function Stat({label,value}:{label:string,value:string}){return <div className="rounded-xl border border-white/10 bg-white/[.025] p-3"><div className="text-[10px] tracking-widest text-white/30">{label}</div><div className="mt-1 text-xl font-semibold">{value}</div></div>}
function Risk({risk}:{risk:number}){return <div className="text-right"><div className="text-2xl font-semibold">{risk}</div><div className="text-[10px] text-white/35">RISK</div></div>}
