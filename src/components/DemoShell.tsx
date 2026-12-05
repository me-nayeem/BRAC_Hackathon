"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDemo } from "@/lib/store";
import { SELLER } from "@/lib/data";
import { Logo } from "./ui";

export default function DemoShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const { reset, orders } = useDemo();
  const pending = orders.filter((o) => o.status === "review").length;

  const nav = [
    { href: "/demo/", label: "Orders", badge: pending },
    { href: "/demo/dashboard/", label: "Savings" },
  ];

  return (
    <div className="min-h-screen">
      <div className="bg-ink px-4 py-2 text-center text-xs text-paper/90 sm:text-sm">
        <span className="font-semibold text-accent-bright">Demo · sample data.</span> Round 1 prototype: AI results shown here are pre-written examples of what Nishchit will produce.
      </div>
      <header className="sticky top-0 z-20 border-b border-paper-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-4">
          <Link href="/" aria-label="Nishchit home">
            <Logo compact />
          </Link>
          <nav className="flex items-center gap-1 sm:ml-2" aria-label="Demo">
            {nav.map((n) => {
              const active = n.href === "/demo/" ? path === "/demo/" || path?.startsWith("/demo/order") : path?.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${active ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"}`}
                >
                  {n.label}
                  {!!n.badge && <span className="rounded-full bg-accent px-1.5 text-xs text-white">{n.badge}</span>}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-sm text-muted md:inline">
              Signed in as <span className="font-semibold text-ink">{SELLER.name}</span>
            </span>
            <button onClick={reset} className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-semibold text-muted hover:bg-white hover:text-ink sm:px-3">
              ↻ <span className="hidden sm:inline">Reset demo</span>
              <span className="sr-only sm:hidden">Reset demo</span>
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</main>
    </div>
  );
}
