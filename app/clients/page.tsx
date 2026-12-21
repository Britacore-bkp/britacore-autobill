import Link from "next/link";
import { Plus, Search, Mail, ArrowUpRight } from "lucide-react";
import { clients } from "@/lib/demo-data";
import { money } from "@/lib/format";
import { StatusBadge } from "@/components/status-badge";

export default function ClientsPage() {
  return <div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-medium text-brand">RELATIONSHIPS</p><h1 className="mt-2 text-2xl font-bold">Clients</h1><p className="mt-1 text-sm text-muted">Manage billing contacts and services.</p></div><Link href="/clients/new" className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white"><Plus size={15}/>Add client</Link></div>
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft"><div className="flex items-center gap-2 border-b border-line p-4"><Search size={16} className="text-muted"/><span className="text-xs text-muted">Client directory · {clients.length} sample records</span></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left"><thead className="bg-canvas text-[10px] uppercase tracking-wider text-muted"><tr><th className="px-5 py-3">Client</th><th className="px-5 py-3">Service</th><th className="px-5 py-3">Billing</th><th className="px-5 py-3">Status</th><th className="px-5 py-3"></th></tr></thead><tbody>{clients.map(c=><tr key={c.name} className="border-t border-line text-xs"><td className="px-5 py-4"><p className="font-semibold">{c.name}</p><p className="mt-1 flex items-center gap-1 text-[10px] text-muted"><Mail size={11}/>{c.email}</p></td><td className="px-5 py-4">{c.service}</td><td className="px-5 py-4"><p className="font-semibold">{money(c.amount)}</p><p className="mt-1 text-[10px] text-muted">{c.cycle}</p></td><td className="px-5 py-4"><StatusBadge status={c.status}/></td><td className="px-5 py-4 text-right"><ArrowUpRight size={15} className="inline text-muted"/></td></tr>)}</tbody></table></div></div>
  </div>;
}
