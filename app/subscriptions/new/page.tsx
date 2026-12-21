"use client";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { useState } from "react";

export default function NewSubscriptionPage() {
  const [saved, setSaved] = useState(false);
  return <div className="mx-auto max-w-3xl space-y-6">
    <Link href="/subscriptions" className="inline-flex items-center gap-2 text-xs font-medium text-muted"><ArrowLeft size={14}/>Back to subscriptions</Link>
    <div><p className="text-xs font-medium text-brand">RECURRING BILLING</p><h1 className="mt-2 text-2xl font-bold">New subscription</h1><p className="mt-1 text-sm text-muted">Set the service, billing amount and renewal schedule.</p></div>
    <form onSubmit={e=>{e.preventDefault();setSaved(true)}} className="space-y-5 rounded-2xl border border-line bg-white p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Client<input required placeholder="Client / school name" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Billing email<input required type="email" placeholder="accounts@example.com" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold sm:col-span-2">Service<input required placeholder="Website hosting and maintenance" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Amount (KES)<input required type="number" min="1" step="1" placeholder="14000" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Frequency<select className="mt-2 w-full rounded-xl border border-line bg-white px-3 py-3 text-sm font-normal"><option>Monthly</option><option>Quarterly</option><option>Every 6 months</option><option>Yearly</option></select></label><label className="text-xs font-semibold">Start date<input required type="date" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">First billing date<input required type="date" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label></div>
      <div className="rounded-xl bg-canvas p-4"><p className="text-xs font-semibold">Default reminder schedule</p><p className="mt-1 text-[11px] text-muted">Invoice 7 days before due · reminders 5 and 1 day before · overdue follow-up 3 days after.</p></div>
      {saved && <p role="status" className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">Form validated. Subscription persistence and scheduled billing are not connected yet.</p>}
      <div className="flex justify-end gap-2"><Link href="/subscriptions" className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold">Cancel</Link><button className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white"><Save size={14}/>Save subscription</button></div>
    </form>
  </div>;
}
