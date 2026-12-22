import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error && data.user) {
      const businessName = String(data.user.user_metadata?.business_name || "Britacore Solutions");
      await supabase.from("business_profiles").upsert({
        owner_id: data.user.id,
        legal_name: businessName,
        trading_name: businessName,
        business_email: data.user.email ?? null,
      }, { onConflict: "owner_id" });
      return NextResponse.redirect(new URL(next.startsWith("/") ? next : "/", origin));
    }
  }
  return NextResponse.redirect(new URL("/login?error=Email%20confirmation%20could%20not%20be%20completed.%20Please%20try%20signing%20in.", origin));
}
