import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Clock3, CircleAlert, Plus, Wallet, Users, FileText, CalendarClock } from "lucide-react";
import { invoices } from "@/lib/demo-data";
import { money, shortDate } from "@/lib/format";
import { StatusBadge } from "@/components/status-badge";

const metrics = [
  { label: "Collected this month", value: 0, note: "Payments recorded in this workspace", icon: Wallet, tone: "bg-violet-50 text-brand" },
  { label: "Outstanding invoices", value: 22500, note: "Across 2 unpaid invoices", icon: FileText, tone: "bg-amber-50 text-amber-700" },
  { label: "Active clients", value: 3, note: "Demo records — replace with live data", icon: Users, tone: "bg-sky-50 text-sky-700" },
  { label: "Upcoming renewals", value: 2, note: "Within the next 30 days", icon: CalendarClock, tone: "bg-emerald-50 text-emerald-700" },
];

export default function Dashboard() {
  return <div className="space-y-8">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="text-xs font-medium text-brand">MONDAY, 21 DECEMBER 2026</p><h1 className="mt-2 text-2xl font-bold tracking-tight md:text-[28px]">Business overview</h1><p className="mt-1 text-sm text-muted">Keep your client billing and collections organised.</p></div>
      <Link href="/clients/new" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-semibold shadow-sm hover:bg-canvas"><Plus size={15}/>Add client</Link>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, value, note, icon: Icon, tone }) => <div key={label} className="rounded-2xl border border-line bg-white p-5 shadow-soft">
        <div className="flex items-center justify-between"><span className="text-xs font-medium text-muted">{label}</span><span className={`grid h-9 w-9 place-items-center rounded-xl ${tone}`}><Icon size={17}/></span></div>
        <p className="mt-5 text-[25px] font-bold tracking-tight">{typeof value === "number" && label !== "Active clients" ? money(value) : value}</p><p className="mt-1 text-[11px] text-muted">{note}</p>
      </div>)}
    </div>
    <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
      <section className="rounded-2xl border border-line bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-line px-5 py-4"><div><h2 className="text-sm font-bold">Recent invoices</h2><p className="mt-1 text-[11px] text-muted">A quick view of client billing</p></div><Link href="/invoices" className="flex items-center gap-1 text-xs font-semibold text-brand">View all <ArrowRight size={14}/></Link></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead><tr className="text-[10px] uppercase tracking-wider text-muted"><th className="px-5 py-3 font-semibold">Invoice</th><th className="px-5 py-3 font-semibold">Client</th><th className="px-5 py-3 font-semibold">Due date</th><th className="px-5 py-3 font-semibold">Amount</th><th className="px-5 py-3 font-semibold">Status</th></tr></thead><tbody>{invoices.map(inv => <tr key={inv.id} className="border-t border-line text-xs"><td className="px-5 py-4 font-semibold">{inv.id}</td><td className="px-5 py-4">{inv.client}<p className="mt-1 text-[10px] text-muted">{inv.service}</p></td><td className="px-5 py-4 text-muted">{shortDate(inv.dueDate)}</td><td className="px-5 py-4 font-semibold">{money(inv.amount)}</td><td className="px-5 py-4"><StatusBadge status={inv.status}/></td></tr>)}</tbody></table></div>
      </section>
      <section className="rounded-2xl border border-line bg-white p-5 shadow-soft">
        <h2 className="text-sm font-bold">Billing shortcuts</h2><p className="mt-1 text-[11px] text-muted">Common actions for your daily workflow.</p>
        <div className="mt-5 space-y-2">
          {[{href:"/clients/new",title:"Add a new client",desc:"Save billing contact details",icon:Users},{href:"/invoices/new",title:"Create an invoice",desc:"Prepare a one-off billing request",icon:FileText},{href:"/subscriptions/new",title:"Set up recurring billing",desc:"Schedule the next billing cycle",icon:Clock3},{href:"/payments",title:"Record a payment",desc:"Reconcile an M-Pesa transaction",icon:Wallet}].map(({href,title,desc,icon:Icon})=><Link href={href} key={href} className="flex items-center gap-3 rounded-xl border border-line p-3 transition hover:border-brand/30 hover:bg-[#faf9ff]"><span className="grid h-9 w-9 place-items-center rounded-lg bg-canvas text-[#666b78]"><Icon size={16}/></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold">{title}</span><span className="mt-1 block text-[10px] text-muted">{desc}</span></span><ArrowRight size={15} className="text-muted"/></Link>)}
        </div>
        <div className="mt-5 rounded-xl bg-amber-50 p-3"><div className="flex items-center gap-2 text-xs font-semibold text-amber-800"><CircleAlert size={15}/>Demo workspace</div><p className="mt-1 text-[10px] leading-relaxed text-amber-800/80">Figures and sample clients are illustrative. Connect the database before using this for real billing.</p></div>
      </section>
    </div>
  </div>;
}
