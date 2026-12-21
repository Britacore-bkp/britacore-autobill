import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateClientRecord } from "../../actions";

export default async function EditClientPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: client, error } = await supabase.from("clients").select("*").eq("id", id).eq("owner_id", user.id).single();
  if (error || !client) notFound();

  return <div className="mx-auto max-w-3xl space-y-6">
    <Link href="/clients" className="inline-flex items-center gap-2 text-xs font-medium text-muted"><ArrowLeft size={14}/>Back to clients</Link>
    <div><p className="text-xs font-medium text-brand">CLIENT DIRECTORY</p><h1 className="mt-2 text-2xl font-bold">Edit client</h1><p className="mt-1 text-sm text-muted">Update this customer's billing contact information.</p></div>
    <form action={updateClientRecord} className="space-y-5 rounded-2xl border border-line bg-white p-6 shadow-soft">
      <input type="hidden" name="id" value={client.id}/>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-xs font-semibold">Business / school name *<input name="name" required defaultValue={client.name} maxLength={160} className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
        <label className="text-xs font-semibold">Contact person<input name="contact_person" defaultValue={client.contact_person || ""} maxLength={160} className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
        <label className="text-xs font-semibold">Billing email *<input name="billing_email" required type="email" defaultValue={client.billing_email} maxLength={254} className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
        <label className="text-xs font-semibold">Phone number<input name="phone" defaultValue={client.phone || ""} maxLength={40} className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
        <label className="text-xs font-semibold">KRA PIN<input name="kra_pin" defaultValue={client.kra_pin || ""} maxLength={20} className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
        <label className="text-xs font-semibold">Billing address<input name="billing_address" defaultValue={client.billing_address || ""} maxLength={300} className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
      </div>
      <label className="block text-xs font-semibold">Internal notes<textarea name="notes" rows={3} defaultValue={client.notes || ""} maxLength={2000} className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
      <div className="flex justify-end gap-2"><Link href="/clients" className="rounded-xl border border-line px-4 py-2.5 text-xs font-semibold">Cancel</Link><button className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-semibold text-white"><Save size={14}/>Save changes</button></div>
    </form>
  </div>;
}
