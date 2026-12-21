"use client";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { useState } from "react";

export default function NewClientPage() {
  const [saved, setSaved] = useState(false);
  return <div className="mx-auto max-w-3xl space-y-6">
    <Link href="/clients" className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-ink"><ArrowLeft size={14}/>Back to clients</Link>
    <div><p className="text-xs font-medium text-brand">CLIENT DIRECTORY</p><h1 className="mt-2 text-2xl font-bold">Add a client</h1><p className="mt-1 text-sm text-muted">Capture the details used for billing and reminders.</p></div>
    <form onSubmit={e=>{e.preventDefault();setSaved(true)}} className="space-y-5 rounded-2xl border border-line bg-white p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Business / school name<input required placeholder="e.g. Demo School" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Contact person<input placeholder="Accounts contact" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Billing email<input required type="email" placeholder="accounts@example.com" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Phone number<input placeholder="+254..." className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">KRA PIN (optional)<input placeholder="Client PIN, where applicable" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Billing address<input placeholder="Postal / physical address" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label></div>
      {saved && <p role="status" className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">Form validated. Database saving is not connected yet; no client has been stored.</p>}
      <div className="flex justify-end gap-2"><Link href="/clients" className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold">Cancel</Link><button className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white"><Save size={14}/>Save client</button></div>
    </form>
  </div>;
}
