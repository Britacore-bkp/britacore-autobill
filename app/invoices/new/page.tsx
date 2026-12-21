"use client";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { useState } from "react";

export default function NewInvoicePage() {
  const [saved, setSaved] = useState(false);
  return <div className="mx-auto max-w-3xl space-y-6">
    <Link href="/invoices" className="inline-flex items-center gap-2 text-xs font-medium text-muted"><ArrowLeft size={14}/>Back to invoices</Link>
    <div><p className="text-xs font-medium text-brand">BILLING</p><h1 className="mt-2 text-2xl font-bold">Create invoice</h1><p className="mt-1 text-sm text-muted">Prepare a billing request. This does not issue a KRA tax invoice.</p></div>
    <form onSubmit={e=>{e.preventDefault();setSaved(true)}} className="space-y-5 rounded-2xl border border-line bg-white p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold">Client<input required placeholder="Client name" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Billing email<input required type="email" placeholder="accounts@example.com" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold sm:col-span-2">Service description<input required placeholder="Annual website hosting" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Amount (KES)<input required type="number" min="1" step="1" placeholder="14000" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold">Due date<input required type="date" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label><label className="text-xs font-semibold sm:col-span-2">Payment instructions<textarea rows={3} placeholder="Pay via Britacore M-Pesa Paybill..." className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label></div>
      {saved && <p role="status" className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">Form validated. Invoice persistence and PDF generation are not connected yet; no invoice has been issued.</p>}
      <div className="flex justify-end gap-2"><Link href="/invoices" className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold">Cancel</Link><button className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white"><Save size={14}/>Save draft</button></div>
    </form>
  </div>;
}
