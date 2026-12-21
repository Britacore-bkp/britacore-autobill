import { Bell, CalendarClock, Wallet, ReceiptText, Settings, Repeat2 } from "lucide-react";

const sections: Record<string, { title: string; eyebrow: string; description: string; icon: typeof Bell; items: string[] }> = {
  subscriptions: { title: "Subscriptions", eyebrow: "RECURRING BILLING", description: "Configure billing schedules and upcoming renewals.", icon: Repeat2, items: ["Monthly, quarterly and annual billing cycles", "Advance invoice generation", "Pause, resume and cancel controls", "Next billing date and renewal history"] },
  payments: { title: "Payments", eyebrow: "COLLECTIONS", description: "Record incoming payments and reconcile M-Pesa references.", icon: Wallet, items: ["Manual payment recording", "M-Pesa transaction reference", "Partial payment allocation", "Payment history and receipts"] },
  reminders: { title: "Reminders", eyebrow: "EMAIL AUTOMATION", description: "Manage invoice delivery and follow-up schedules.", icon: Bell, items: ["7 days before: send invoice", "5 days before: reminder", "1 day before: reminder", "Due date and overdue follow-ups"] },
  tax: { title: "Tax & expenses", eyebrow: "RECORDKEEPING", description: "Keep revenue, allowable-expense evidence and tax invoice references organised.", icon: ReceiptText, items: ["Revenue and expense ledger", "eTIMS invoice reference register", "Monthly profit estimate", "Export records for tax review"] },
  settings: { title: "Settings", eyebrow: "WORKSPACE CONFIGURATION", description: "Configure Britacore's billing identity and collection instructions.", icon: Settings, items: ["Business name and contact details", "Invoice numbering preferences", "M-Pesa Paybill instructions", "Email sender and reminder defaults"] },
};
export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const data = sections[section];
  if (!data) return <div className="rounded-2xl border border-line bg-white p-8"><h1 className="text-xl font-bold">Page not found</h1></div>;
  const Icon = data.icon;
  return <div className="mx-auto max-w-4xl space-y-6"><div><p className="text-xs font-medium text-brand">{data.eyebrow}</p><h1 className="mt-2 text-2xl font-bold">{data.title}</h1><p className="mt-1 text-sm text-muted">{data.description}</p></div><div className="rounded-2xl border border-line bg-white p-6 shadow-soft"><span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand"><Icon size={20}/></span><h2 className="mt-5 text-sm font-bold">Planned workspace capabilities</h2><ul className="mt-4 space-y-3">{data.items.map(item=><li key={item} className="flex items-start gap-3 text-sm text-[#555a67]"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand"/>{item}</li>)}</ul><p className="mt-6 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">This module is scaffolded but not yet connected to persistent storage or external services.</p></div></div>;
}
