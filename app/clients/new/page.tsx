import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { createClientRecord } from "../actions";

export default async function NewClientPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return <div className="mx-auto max-w-3xl space-y-6">
    <Link href="/clients" className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-ink"><ArrowLeft size={14}/>Back to clients</Link>
    <div><p className="text-xs font-medium text-brand">CLIENT DIRECTORY</p><h1 className="mt-2 text-2xl font-bold">Add a client</h1><p className="mt-1 text-sm text-muted">Capture the details used for billing and reminders.</p></div>
    {params.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{params.error}</p>}
    <form action={createClientRecord} className="space-y-5 rounded-2xl border border-line bg-white p-6 shadow-soft">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold">Business / school name *<input name="name" required maxLength={160} placeholder="e.g. Demo School" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label>
        <label className="text-xs font-semibold">Contact person<input name="contact_person" maxLength={160} placeholder="Accounts contact" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label>
        <label className="text-xs font-semibold">Billing email *<input name="billing_email" required type="email" maxLength={254} placeholder="accounts@example.com" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label>
        <label className="text-xs font-semibold">Phone number<input name="phone" maxLength={40} placeholder="+254..." className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label>
        <label className="text-xs font-semibold">KRA PIN (optional)<input name="kra_pin" maxLength={20} placeholder="Client PIN, where applicable" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label>
        <label className="text-xs font-semibold">Billing address<input name="billing_address" maxLength={300} placeholder="Postal / physical address" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label>
      </div>
      <label className="block text-xs font-semibold">Internal notes<textarea name="notes" rows={3} maxLength={2000} placeholder="Optional notes for your team" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal outline-none focus:border-brand"/></label>
      <div className="flex justify-end gap-2"><Link href="/clients" className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold">Cancel</Link><button className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white"><Save size={14}/>Save client</button></div>
    </form>
  </div>;
}
