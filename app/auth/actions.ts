"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/login?error=Email%20or%20password%20is%20incorrect.");
  redirect("/");
}

export async function signUp(formData: FormData) {
  const businessName = String(formData.get("business_name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  if (!businessName) redirect("/login?error=Enter%20your%20business%20name.");
  if (password.length < 8) redirect("/login?error=Password%20must%20be%20at%20least%208%20characters.");

  const supabase = await createClient();
  const origin = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const { error, data } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/`,
      data: { business_name: businessName },
    },
  });
  if (error) redirect("/login?error=Could%20not%20create%20account.%20Check%20if%20this%20email%20is%20already%20registered.");
  if (data.session) redirect("/");
  redirect("/login?message=Account%20created.%20Check%20your%20email%20to%20confirm%20your%20address%2C%20then%20sign%20in.");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
