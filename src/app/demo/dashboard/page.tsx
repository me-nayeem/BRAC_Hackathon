"use client";

import Link from "next/link";
import { DASHBOARD as D, taka } from "@/lib/data";
import { useDemo } from "@/lib/store";

export default function Dashboard() {
  const { orders } = useDemo();
  const decidedToday = orders.filter((o) => ["booked", "sms_sent", "awaiting_fee", "cancelled"].includes(o.status) && o.importGroup).length;
  const saved = D.returnsAvoided * D.avgCourierCost;
  const precision = Math.round((D.predictionCheck[0].value / (D.predictionCheck[0].value + D.predictionCheck[1].value)) * 100);

  const tiles = [
    { n: D.ordersChecked.toLocaleString("en-IN"), l: "orders checked" },
    { n: D.flagged.toString(), l: "flagged for review" },
    { n: D.returnsAvoided.toString(), l: "returns avoided" },
    { n: taka(saved), l: "courier fees saved", hi: true },
  ];

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Savings report</p>
          <h1 className="mt-2 font-display text-3xl font-bold">What Nishchit saved you</h1>
          <p className="mt-1 text-body">{D.period}</p>
        </div>
        {decidedToday > 0 && (
          <p className="rounded-xl bg-low-soft px-4 py-2 text-sm font-semibold text-low">
            ✓ You handled {decidedToday} new {decidedToday === 1 ? "order" : "orders"} in this demo
          </p>
        )}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.l} className={`rounded-2xl p-5 ${t.hi ? "bg-ink text-paper" : "card"}`}>
            <p className="font-display text-3xl font-bold sm:text-4xl">{t.n}</p>
            <p className={`mt-1 text-sm ${t.hi ? "text-paper/80" : "text-body"}`}>{t.l}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card p-5 sm:p-6">
          <h2 className="eyebrow">Return rate by week</h2>
          <p className="mt-2 text-sm text-body">Before Nishchit vs with Nishchit (sample data)</p>
          <Chart />
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="eyebrow">Is the AI right?</h2>
          <p className="mt-2 text-sm text-body">Every prediction is checked against what really happened.</p>
          <ul className="mt-4 space-y-3">
            {D.predictionCheck.map((p) => (
              <li key={p.label} className="flex items-center justify-between gap-4 border-b border-paper-line pb-3 last:border-0">
                <span className="text-sm">{p.label}</span>
                <span className={`font-display text-xl font-bold ${p.tone === "good" ? "text-low" : "text-mid"}`}>{p.value}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-paper-2 p-3">
              <p className="font-display text-2xl font-bold">{precision}%</p>
              <p className="text-xs text-body">of high-risk flags were right</p>
            </div>
            <div className="rounded-xl bg-paper-2 p-3">
              <p className="font-display text-2xl font-bold">{D.falsePositiveRate}%</p>
              <p className="text-xs text-body">genuine orders wrongly flagged (goal: under 10%)</p>
            </div>
          </div>
        </section>
      </div>

      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="font-display text-2xl font-bold">{D.hoursSaved} h / week</p>
          <p className="text-sm text-body">of order typing and confirmation calls removed</p>
        </div>
        <div className="card p-5">
          <p className="font-display text-2xl font-bold">{taka(D.avgCourierCost)}</p>
          <p className="text-sm text-body">average courier cost lost on each return</p>
        </div>
        <div className="card p-5">
          <p className="font-display text-2xl font-bold">1,240 orders</p>
          <p className="text-sm text-body">stored as a digital sales record lenders can use (SDG 8.3)</p>
        </div>
      </section>

      <p className="mt-6 text-xs text-muted">
        All numbers on this page are sample data for the Round 1 prototype. Real results will come from the pilot with sellers.{" "}
        <Link href="/demo/" className="font-semibold text-ink hover:underline">
          Back to orders
        </Link>
      </p>
    </div>
  );
}

function Chart() {
  const H = 180;
  const max = 30;
  return (
    <div className="mt-5">
      <div className="flex items-end gap-6 sm:gap-10" style={{ height: H }} role="img" aria-label={`Weekly return rate. ${D.weeks.map((w) => `${w.label}: before ${w.before}%, with Nishchit ${w.after}%`).join("; ")}`}>
        {D.weeks.map((w) => (
          <div key={w.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-full w-full items-end justify-center gap-1.5">
              <div className="flex w-1/2 max-w-[36px] flex-col items-center justify-end">
                <span className="mb-1 text-xs text-muted">{w.before}%</span>
                <div className="w-full rounded-t-md bg-[#B4B2A9]" style={{ height: (w.before / max) * (H - 30) }} />
              </div>
              <div className="flex w-1/2 max-w-[36px] flex-col items-center justify-end">
                <span className="mb-1 text-xs font-semibold text-accent">{w.after}%</span>
                <div className="w-full rounded-t-md bg-accent" style={{ height: (w.after / max) * (H - 30) }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-6 border-t border-paper-line pt-2 sm:gap-10">
        {D.weeks.map((w) => (
          <span key={w.label} className="flex-1 text-center text-xs text-muted">
            {w.label}
          </span>
        ))}
      </div>
      <div className="mt-3 flex gap-4 text-xs text-body">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-[#B4B2A9]" aria-hidden /> Before Nishchit
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-sm bg-accent" aria-hidden /> With Nishchit
        </span>
      </div>
    </div>
  );
}
