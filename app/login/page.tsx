import { signIn, signUp } from "@/app/auth/actions";
import Image from "next/image";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const params = await searchParams;
  return <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-5xl items-center gap-10 py-8 lg:grid-cols-2">
    <div className="hidden lg:block"><Image src="/britacore-logo.svg" alt="Britacore" width={180} height={203} priority className="mb-6 h-24 w-auto object-contain"/><p className="text-xs font-semibold tracking-[.2em] text-brand">BRITACORE SOLUTIONS</p><h1 className="mt-3 text-4xl font-bold tracking-tight">Billing, without the busywork.</h1><p className="mt-3 max-w-sm text-sm leading-6 text-muted">A private workspace to manage clients, invoices, subscriptions and collections.</p></div>
    <div className="space-y-6 rounded-2xl border border-line bg-white p-7 shadow-soft">
      <div className="flex items-center gap-3 lg:hidden"><Image src="/britacore-logo.svg" alt="Britacore" width={54} height={61} priority/><div><p className="text-sm font-bold">BRITACORE</p><p className="text-[11px] text-muted">AutoBill workspace</p></div></div>
      <div><p className="text-xs font-semibold tracking-wider text-brand">WELCOME TO AUTOBILL</p><h2 className="mt-2 text-2xl font-bold">Sign in to your workspace</h2><p className="mt-2 text-sm text-muted">Sign in or create your Britacore billing account.</p></div>
      {params.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{params.error}</p>}
      {params.message && <p role="status" className="rounded-xl bg-green-50 p-3 text-xs text-green-700">{params.message}</p>}
      <form action={signIn} className="space-y-4">
        <label className="block text-xs font-semibold">Email address<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
        <label className="block text-xs font-semibold">Password<input name="password" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
        <button className="w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white">Sign in</button>
      </form>
      <div className="border-t border-line pt-5"><h3 className="text-sm font-bold">Create your account</h3><p className="mb-3 mt-1 text-xs text-muted">Register your business workspace. Use an email you can access.</p>
        <form action={signUp} className="space-y-3">
          <input name="business_name" required maxLength={160} placeholder="Business / organisation name" className="w-full rounded-xl border border-line px-3 py-3 text-sm"/>
          <input name="email" type="email" required placeholder="Business email" className="w-full rounded-xl border border-line px-3 py-3 text-sm"/>
          <input name="password" type="password" required minLength={8} placeholder="Create password (at least 8 characters)" className="w-full rounded-xl border border-line px-3 py-3 text-sm"/>
          <button className="w-full rounded-xl border border-line px-4 py-3 text-sm font-semibold hover:bg-canvas">Create account</button>
        </form>
      </div>
      <p className="text-center text-[10px] text-muted">Your account and billing records are protected by Supabase authentication and database policies.</p>
    </div>
  </div>;
}
