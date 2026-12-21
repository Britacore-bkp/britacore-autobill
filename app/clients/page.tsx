import Link from "next/link";
import { Plus, Mail, Phone, Archive, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { archiveClientRecord } from "./actions";

export default async function ClientsPage({ searchParams }: { searchParams: Promise<{ success?: string; error?: string }> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <div className="rounded-2xl border border-line bg-white p-8"><h1 className="text-xl font-bold">Sign in required</h1><p className="mt-2 text-sm text-muted">Sign in to view your business client directory.</p><Link className="mt-4 inline-block rounded-xl bg-brand px-4 py-2 text-sm text-white" href="/login">Go to sign in</Link></div>;
  const { data: clients, error } = await supabase.from("clients").select("id,name,contact_person,billing_email,phone,status,created_at").eq("owner_id", user.id).order("created_at", { ascending: false });
  return <div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-medium text-brand">RELATIONSHIPS</p><h1 className="mt-2 text-2xl font-bold">Clients</h1><p className="mt-1 text-sm text-muted">Your saved billing contacts and customer records.</p></div><Link href="/clients/new" className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white"><Plus size={15}/>Add client</Link></div>
    {params.success && <p role="status" className="rounded-xl bg-green-50 p-3 text-xs text-green-800">{params.success}</p>}
    {params.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{params.error}</p>}
    {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">Could not load clients. Confirm that the Supabase migration has been applied and your environment variables are set.</p>}
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
      <div className="border-b border-line p-4 text-xs text-muted">{clients?.length ?? 0} client record(s) · live database</div>
      {clients && clients.length > 0 ? <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left"><thead className="bg-canvas text-[10px] uppercase tracking-wider text-muted"><tr><th className="px-5 py-3">Client</th><th className="px-5 py-3">Contact</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr></thead><tbody>{clients.map(c=><tr key={c.id} className="border-t border-line text-xs"><td className="px-5 py-4"><p className="font-semibold">{c.name}</p><p className="mt-1 flex items-center gap-1 text-[10px] text-muted"><Mail size={11}/>{c.billing_email}</p></td><td className="px-5 py-4"><p>{c.contact_person || "—"}</p><p className="mt-1 flex items-center gap-1 text-[10px] text-muted"><Phone size={11}/>{c.phone || "No phone"}</p></td><td className="px-5 py-4"><span className={c.status==="active"?"rounded-full bg-green-50 px-2 py-1 text-[10px] text-green-700":"rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-600"}>{c.status}</span></td><td className="px-5 py-4"><div className="flex justify-end gap-2"><Link aria-label="Edit client" href={`/clients/${c.id}/edit`} className="rounded-lg border border-line p-2"><Pencil size={13}/></Link>{c.status==="active" && <form action={archiveClientRecord}><input type="hidden" name="id" value={c.id}/><button aria-label="Archive client" className="rounded-lg border border-line p-2"><Archive size={13}/></button></form>}</div></td></tr>)}</tbody></table></div> : <div className="p-10 text-center"><p className="font-semibold">No clients yet</p><p className="mt-2 text-sm text-muted">Add your first customer to start building your billing records.</p><Link href="/clients/new" className="mt-4 inline-flex rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white">Add your first client</Link></div>}
    </div>
  </div>;
}
