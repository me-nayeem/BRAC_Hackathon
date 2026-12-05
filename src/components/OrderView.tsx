"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LEVEL_LABEL, SOURCE_LABEL, taka, type Order } from "@/lib/data";
import { useDemo, useOrder } from "@/lib/store";
import Decision from "./Decision";
import Memo from "./Memo";
import { RiskBadge, StatusPill, StepBar } from "./ui";

// Phases of the simulated "AI reading" sequence
// 0 reading source · 1 fields · 2 address · 3 risk · 4 decision
const DELAYS = [1400, 700, 800, 900];

export default function OrderView({ id }: { id: string }) {
  const order = useOrder(id);
  const { seen, markSeen } = useDemo();
  const already = seen.includes(id);
  const [phase, setPhase] = useState(already ? 4 : 0);

  useEffect(() => {
    if (!order || phase >= 4) return;
    const t = setTimeout(() => {
      const next = phase + 1;
      setPhase(next);
      if (next === 4) markSeen(id);
    }, DELAYS[phase]);
    return () => clearTimeout(t);
  }, [phase, order, id, markSeen]);

  if (!order) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <h1 className="font-display text-2xl font-bold">This order isn’t in your inbox yet</h1>
        <p className="mt-2 text-body">Import it first from the Orders page.</p>
        <Link href="/demo/" className="btn-primary mt-6">
          Go to Orders
        </Link>
      </div>
    );
  }

  const step = phase < 3 ? 2 : phase === 3 ? 3 : 4;

  return (
    <div>
      <div className="card mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <StepBar current={step as 2 | 3 | 4} />
        {phase === 4 && (
          <button onClick={() => setPhase(0)} className="text-sm font-semibold text-muted hover:text-ink">
            ↻ Replay AI reading
          </button>
        )}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Link href="/demo/" className="text-sm font-semibold text-muted hover:text-ink">
          ← Orders
        </Link>
        <h1 className="font-display text-2xl font-bold sm:text-3xl">Order {order.id}</h1>
        <StatusPill status={order.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <Source order={order} reading={phase === 0} />
        <div className="space-y-6">
          <Fields order={order} show={phase >= 1} />
          <Address order={order} show={phase >= 2} />
        </div>
      </div>

      <div className="mt-6">
        <Risk order={order} show={phase >= 3} />
      </div>

      <div className="mt-6">{phase >= 4 ? <Decision order={order} /> : <Waiting />}</div>
    </div>
  );
}

function Panel({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`card p-5 sm:p-6 ${className}`}>
      <h2 className="eyebrow">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-3" aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-5 animate-pulse rounded bg-paper-2" style={{ width: `${90 - i * 15}%` }} />
      ))}
    </div>
  );
}

function Source({ order, reading }: { order: Order; reading: boolean }) {
  return (
    <Panel title="What you received">
      <p className="text-sm text-muted">
        {SOURCE_LABEL[order.source]} · {order.receivedAt}
      </p>
      <div className="relative mt-4">
        {order.source === "memo" && order.memoLines ? (
          <div className="rounded-2xl bg-paper-2 p-6">
            <Memo lines={order.memoLines} scanning={reading} />
          </div>
        ) : order.source === "messenger" ? (
          <div className="relative overflow-hidden rounded-2xl bg-paper-2 p-4">
            <p className="mb-2 text-xs font-semibold text-muted">{order.customer}</p>
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-ink shadow-sm">{order.raw}</div>
            {reading && <div className="pointer-events-none absolute inset-x-0 h-10 animate-scan bg-gradient-to-b from-transparent via-accent-bright/30 to-transparent" aria-hidden />}
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-2xl bg-paper-2 p-4 font-mono text-sm text-ink">
            {order.raw}
            {reading && <div className="pointer-events-none absolute inset-x-0 h-10 animate-scan bg-gradient-to-b from-transparent via-accent-bright/30 to-transparent" aria-hidden />}
          </div>
        )}
      </div>
      <p className="mt-4 text-sm text-body" aria-live="polite">
        {reading ? (
          <span className="font-semibold text-accent">Reading the order{order.source === "memo" ? " with Bangla/English OCR" : ""}…</span>
        ) : (
          "Read automatically. No typing needed."
        )}
      </p>
    </Panel>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-paper-line py-2 last:border-0">
      <dt className="text-sm text-muted">{k}</dt>
      <dd className="text-right font-semibold">{v}</dd>
    </div>
  );
}

function Fields({ order, show }: { order: Order; show: boolean }) {
  return (
    <Panel title="What Nishchit read">
      {show ? (
        <dl className="animate-rise">
          <Row k="Customer" v={order.customer} />
          <Row k="Phone" v={order.phone} />
          <Row
            k="Items"
            v={order.items.map((i) => (
              <span key={i.name} className="block">
                {i.name} × {i.qty}
                {i.note ? ` · ${i.note}` : ""}
              </span>
            ))}
          />
          <Row k="Total" v={`${taka(order.total)} · cash on delivery`} />
        </dl>
      ) : (
        <Skeleton lines={4} />
      )}
    </Panel>
  );
}

function Address({ order, show }: { order: Order; show: boolean }) {
  const a = order.address;
  const parts = [a.district, a.thana, a.area].filter((p) => p && p !== "Unknown");
  return (
    <Panel title="Address check">
      {show ? (
        <div className="animate-rise">
          <p className="text-sm text-muted">Written as: “{a.raw}”</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {parts.map((p, i) => (
              <span key={p} className="flex items-center gap-2">
                <span className="rounded-lg bg-ink px-3 py-1.5 text-sm font-semibold text-paper">{p}</span>
                {i < parts.length - 1 && <span className="text-muted">›</span>}
              </span>
            ))}
          </div>
          {a.detail && <p className="mt-2 text-sm text-body">Detail: {a.detail}</p>}
          {a.missing.length > 0 ? (
            <div className="mt-3 rounded-xl bg-mid-soft p-3 text-sm text-mid">
              <span className="font-semibold">Missing:</span> {a.missing.join(" · ")}
            </div>
          ) : (
            <div className="mt-3 rounded-xl bg-low-soft p-3 text-sm font-semibold text-low">✓ Complete address, matched to a real area</div>
          )}
        </div>
      ) : (
        <Skeleton lines={2} />
      )}
    </Panel>
  );
}

const BAR: Record<string, string> = { low: "bg-low", medium: "bg-mid", high: "bg-high" };

function Risk({ order, show }: { order: Order; show: boolean }) {
  const r = order.risk;
  const max = Math.max(...r.reasons.map((x) => Math.abs(x.points)));
  return (
    <Panel title="Return-risk score">
      {show ? (
        <div className="grid animate-rise gap-6 md:grid-cols-[260px_1fr]">
          <div>
            <p className="font-display text-6xl font-bold">
              {r.score}
              <span className="text-2xl text-muted">/100</span>
            </p>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-paper-2" role="img" aria-label={`Risk ${r.score} out of 100, ${LEVEL_LABEL[r.level]}`}>
              <div className={`h-full rounded-full ${BAR[r.level]}`} style={{ width: `${r.score}%` }} />
            </div>
            <div className="mt-3">
              <RiskBadge level={r.level} />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">Why this score</p>
            <ul className="mt-3 space-y-3">
              {r.reasons.map((x) => (
                <li key={x.label} className="grid grid-cols-[1fr_auto] items-center gap-3 text-sm">
                  <span>{x.label}</span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-12 overflow-hidden rounded-full bg-paper-2 sm:w-16">
                      <span className={`block h-full rounded-full ${x.points > 0 ? "bg-high" : "bg-low"}`} style={{ width: `${(Math.abs(x.points) / max) * 100}%` }} />
                    </span>
                    <span className={`w-[4.5rem] whitespace-nowrap text-right font-semibold ${x.points > 0 ? "text-high" : "text-low"}`}>
                      {x.points > 0 ? `+${x.points}` : x.points} {x.points > 0 ? "risk" : "safe"}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted">Sample reasons. The real model will be trained and tested on real seller orders during the build week.</p>
          </div>
        </div>
      ) : (
        <Skeleton lines={3} />
      )}
    </Panel>
  );
}

function Waiting() {
  return (
    <div className="card p-6 text-center text-muted" aria-live="polite">
      Your options appear when the check is done…
    </div>
  );
}
