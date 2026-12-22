import Link from "next/link";
import { ArrowRight, Clock3, CircleAlert, Plus, Wallet, Users, FileText, CalendarClock } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { money, shortDate } from "@/lib/format";
import { StatusBadge } from "@/components/status-badge";

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);
  const today = new Date();
  const inThirtyDays = new Date();
  inThirtyDays.setDate(today.getDate() + 30);

  const [clientsResult, invoicesResult, paymentsResult, renewalsResult] = await Promise.all([
    supabase.from("clients").select("id", { count: "exact", head: true }).eq("owner_id", user!.id).eq("status", "active"),
    supabase.from("invoices").select("id,invoice_number,due_date,total,amount_paid,status,clients(name)").eq("owner_id", user!.id).neq("status", "void").order("due_date", { ascending: true }).limit(6),
    supabase.from("payments").select("amount").eq("owner_id", user!.id).gte("paid_at", startOfMonth.toISOString()),
    supabase.from("subscriptions").select("amount").eq("owner_id", user!.id).eq("status", "active").gte("next_billing_on", today.toISOString().slice(0,10)).lte("next_billing_on", inThirtyDays.toISOString().slice(0,10)),
  ]);
  const activeClients = clientsResult.count ?? 0;
  const invoices = invoicesResult.data ?? [];
  const collected = (paymentsResult.data ?? []).reduce((sum,p) => sum + Number(p.amount), 0);
  const outstanding = invoices.reduce((sum,inv) => sum + Math.max(0, Number(inv.total) - Number(inv.amount_paid)), 0);
  const renewals = (renewalsResult.data ?? []).reduce((sum,s) => sum + Number(s.amount), 0);
  const metrics = [
    { label: "Collected this month", value: money(collected), note: "Payments recorded this month", icon: Wallet, tone: "bg-violet-50 text-brand" },
    { label: "Outstanding invoices", value: money(outstanding), note: "Unpaid balance in recent invoices", icon: FileText, tone: "bg-amber-50 text-amber-700" },
    { label: "Active clients", value: String(activeClients), note: "Your saved client records", icon: Users, tone: "bg-sky-50 text-sky-700" },
    { label: "Upcoming renewals", value: money(renewals), note: "Active subscriptions due in 30 days", icon: CalendarClock, tone: "bg-emerald-50 text-emerald-700" },
  ];
  return <div className="space-y-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-medium text-brand">{new Intl.DateTimeFormat("en-KE",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date()).toUpperCase()}</p><h1 className="mt-2 text-2xl font-bold tracking-tight md:text-[28px]">Business overview</h1><p className="mt-1 text-sm text-muted">Your live billing and collections overview.</p></div><Link href="/clients/new" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-xs font-semibold shadow-sm hover:bg-canvas"><Plus size={15}/>Add client</Link></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(({label,value,note,icon:Icon,tone})=><div key={label} className="rounded-2xl border border-line bg-white p-5 shadow-soft"><div className="flex items-center justify-between"><span className="text-xs font-medium text-muted">{label}</span><span className={`grid h-9 w-9 place-items-center rounded-xl ${tone}`}><Icon size={17}/></span></div><p className="mt-5 text-[25px] font-bold tracking-tight">{value}</p><p className="mt-1 text-[11px] text-muted">{note}</p></div>)}</div>
    <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
      <section className="rounded-2xl border border-line bg-white shadow-soft"><div className="flex items-center justify-between border-b border-line px-5 py-4"><div><h2 className="text-sm font-bold">Recent invoices</h2><p className="mt-1 text-[11px] text-muted">Invoices from your database</p></div><Link href="/invoices" className="flex items-center gap-1 text-xs font-semibold text-brand">View all <ArrowRight size={14}/></Link></div>
        {invoices.length ? <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead><tr className="text-[10px] uppercase tracking-wider text-muted"><th className="px-5 py-3 font-semibold">Invoice</th><th className="px-5 py-3 font-semibold">Client</th><th className="px-5 py-3 font-semibold">Due date</th><th className="px-5 py-3 font-semibold">Amount</th><th className="px-5 py-3 font-semibold">Status</th></tr></thead><tbody>{invoices.map(inv=><tr key={inv.id} className="border-t border-line text-xs"><td className="px-5 py-4 font-semibold">{inv.invoice_number}</td><td className="px-5 py-4">{(inv.clients as {name?:string}|null)?.name ?? "Client"} </td><td className="px-5 py-4 text-muted">{shortDate(inv.due_date)}</td><td className="px-5 py-4 font-semibold">{money(Number(inv.total))}</td><td className="px-5 py-4"><StatusBadge status={inv.status}/></td></tr>)}</tbody></table></div> : <div className="p-10 text-center"><p className="font-semibold">No invoices yet</p><p className="mt-2 text-sm text-muted">Once you create invoices, they'll appear here.</p><Link href="/invoices/new" className="mt-4 inline-flex rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white">Create your first invoice</Link></div>}
      </section>
      <section className="rounded-2xl border border-line bg-white p-5 shadow-soft"><h2 className="text-sm font-bold">Billing shortcuts</h2><p className="mt-1 text-[11px] text-muted">Common actions for your daily workflow.</p><div className="mt-5 space-y-2">{[{href:"/clients/new",title:"Add a new client",desc:"Save billing contact details",icon:Users},{href:"/invoices/new",title:"Create an invoice",desc:"Prepare a one-off billing request",icon:FileText},{href:"/subscriptions/new",title:"Set up recurring billing",desc:"Schedule the next billing cycle",icon:Clock3},{href:"/payments",title:"Record a payment",desc:"Reconcile an M-Pesa transaction",icon:Wallet}].map(({href,title,desc,icon:Icon})=><Link href={href} key={href} className="flex items-center gap-3 rounded-xl border border-line p-3 transition hover:border-brand/30 hover:bg-[#faf9ff]"><span className="grid h-9 w-9 place-items-center rounded-lg bg-canvas text-[#666b78]"><Icon size={16}/></span><span className="min-w-0 flex-1"><span className="block text-xs font-semibold">{title}</span><span className="mt-1 block text-[10px] text-muted">{desc}</span></span><ArrowRight size={15} className="text-muted"/></Link>)}</div><div className="mt-5 rounded-xl bg-amber-50 p-3"><div className="flex items-center gap-2 text-xs font-semibold text-amber-800"><CircleAlert size={15}/>Live workspace</div><p className="mt-1 text-[10px] leading-relaxed text-amber-800/80">Figures on this page are calculated from your own saved records. Empty records show zero, not demo figures.</p></div></section>
    </div>
  </div>;
}
