"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, Repeat2, FileText, Wallet, Bell,
  ReceiptText, Settings, CircleHelp, Menu, ChevronDown, Plus,
} from "lucide-react";
import { useState } from "react";

const navigation = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Subscriptions", href: "/subscriptions", icon: Repeat2 },
  { label: "Invoices", href: "/invoices", icon: FileText },
  { label: "Payments", href: "/payments", icon: Wallet },
  { label: "Reminders", href: "/reminders", icon: Bell },
  { label: "Tax & expenses", href: "/tax", icon: ReceiptText },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-white transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[76px] items-center gap-3 border-b border-line px-6">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-sm font-bold text-white">B</div>
          <div><p className="text-sm font-bold tracking-tight">BRITACORE</p><p className="text-[11px] text-muted">AutoBill workspace</p></div>
        </div>
        <div className="px-4 pt-7">
          <p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[.16em] text-muted">Workspace</p>
          <nav className="space-y-1">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return <Link key={href} href={href} onClick={() => setMobileOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${active ? "bg-brand-soft text-brand" : "text-[#656977] hover:bg-canvas hover:text-ink"}`}>
                <Icon size={17} strokeWidth={1.8}/>{label}
              </Link>;
            })}
          </nav>
        </div>
        <div className="mt-auto space-y-1 border-t border-line p-4">
          <Link href="/settings" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-[#656977] hover:bg-canvas"><Settings size={17}/>Settings</Link>
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-canvas p-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#e9e2ff] text-xs font-bold text-brand">MD</div>
            <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">Britacore Admin</p><p className="text-[10px] text-muted">Owner workspace</p></div>
            <ChevronDown size={15} className="text-muted"/>
          </div>
        </div>
      </aside>
      {mobileOpen && <button aria-label="Close menu" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-black/20 lg:hidden"/>}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-line bg-white/90 px-5 backdrop-blur md:px-9">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-lg p-2 hover:bg-canvas lg:hidden"><Menu size={19}/></button>
            <div><p className="text-sm font-semibold">Good morning</p><p className="text-[11px] text-muted">Here&apos;s your billing activity at a glance.</p></div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/invoices/new" className="flex items-center gap-2 rounded-xl bg-brand px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#5537c4]"><Plus size={15}/>Create invoice</Link>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-5 py-8 md:px-9">{children}</main>
      </div>
    </div>
  );
}
