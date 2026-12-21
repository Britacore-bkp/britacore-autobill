import { signIn, signUp } from "@/app/auth/actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const params = await searchParams;
  return <div className="mx-auto mt-12 max-w-md space-y-6 rounded-2xl border border-line bg-white p-7 shadow-soft">
    <div><p className="text-xs font-semibold tracking-wider text-brand">BRITACORE AUTOBILL</p><h1 className="mt-2 text-2xl font-bold">Sign in to your workspace</h1><p className="mt-2 text-sm text-muted">Use your business account to manage clients and billing records.</p></div>
    {params.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{params.error}</p>}
    {params.message && <p role="status" className="rounded-xl bg-green-50 p-3 text-xs text-green-700">{params.message}</p>}
    <form action={signIn} className="space-y-4">
      <label className="block text-xs font-semibold">Email<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
      <label className="block text-xs font-semibold">Password<input name="password" type="password" required autoComplete="current-password" className="mt-2 w-full rounded-xl border border-line px-3 py-3 text-sm font-normal"/></label>
      <button className="w-full rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white">Sign in</button>
    </form>
    <div className="border-t border-line pt-4"><p className="mb-3 text-xs text-muted">New workspace? Create an account. Supabase email confirmation may be required.</p><form action={signUp} className="space-y-3"><input name="email" type="email" required placeholder="Business email" className="w-full rounded-xl border border-line px-3 py-3 text-sm"/><input name="password" type="password" required minLength={8} placeholder="Create password (8+ characters)" className="w-full rounded-xl border border-line px-3 py-3 text-sm"/><button className="w-full rounded-xl border border-line px-4 py-3 text-sm font-semibold">Create account</button></form></div>
  </div>;
}
