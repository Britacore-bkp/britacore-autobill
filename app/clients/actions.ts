"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function field(data: FormData, key: string) {
  const value = String(data.get(key) || "").trim();
  return value || null;
}

export async function createClientRecord(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const name = field(formData, "name");
  const billing_email = field(formData, "billing_email");
  if (!name || !billing_email) redirect("/clients/new?error=Name%20and%20billing%20email%20are%20required.");

  const { error } = await supabase.from("clients").insert({
    owner_id: user.id,
    name,
    contact_person: field(formData, "contact_person"),
    billing_email,
    phone: field(formData, "phone"),
    kra_pin: field(formData, "kra_pin"),
    billing_address: field(formData, "billing_address"),
    notes: field(formData, "notes"),
  });
  if (error) redirect("/clients/new?error=Could%20not%20save%20client.%20Check%20the%20database%20migration%20and%20permissions.");
  revalidatePath("/clients");
  redirect("/clients?success=Client%20saved.");
}

export async function updateClientRecord(formData: FormData) {
  const id = String(formData.get("id") || "");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const name = field(formData, "name");
  const billing_email = field(formData, "billing_email");
  if (!id || !name || !billing_email) redirect("/clients");

  const { error } = await supabase.from("clients").update({
    name, billing_email,
    contact_person: field(formData, "contact_person"),
    phone: field(formData, "phone"),
    kra_pin: field(formData, "kra_pin"),
    billing_address: field(formData, "billing_address"),
    notes: field(formData, "notes"),
  }).eq("id", id).eq("owner_id", user.id);
  if (error) redirect("/clients?error=Could%20not%20update%20client.");
  revalidatePath("/clients");
  redirect("/clients?success=Client%20updated.");
}

export async function archiveClientRecord(formData: FormData) {
  const id = String(formData.get("id") || "");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("clients").update({ status: "archived" }).eq("id", id).eq("owner_id", user.id);
  revalidatePath("/clients");
  redirect("/clients?success=Client%20archived.");
}
