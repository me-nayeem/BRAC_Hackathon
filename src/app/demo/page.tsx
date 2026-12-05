"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ImportModal from "@/components/ImportModal";
import { RiskBadge, StatusPill, StepBar } from "@/components/ui";
import { SOURCE_LABEL, taka, type ImportGroup } from "@/lib/data";
import { useDemo } from "@/lib/store";

type Filter = "all" | "review" | "booked";

export default function Inbox() {
  const { orders, imported, importGroup } = useDemo();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const [justImported, setJustImported] = useState<string[]>([]);

  const shown = orders.filter((o) =>
    filter === "all" ? true : filter === "review" ? o.status === "review" : ["booked", "delivered"].includes(o.status),
  );
  const review = orders.filter((o) => o.status === "review").length;
  const high = orders.filter((o) => o.status === "review" && o.risk.level === "high").length;

  function onImport(g: ImportGroup) {
    const ids = importGroup(g);
    setOpen(false);
    setJustImported(ids);
    if (ids.length === 1) router.push(`/demo/order/${ids[0]}/`);
  }

  return (
    <div>
      <div className="card mb-6 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <StepBar current={1} />
        {imported.length === 0 && <p className="text-sm text-muted">Start here: import a new order →</p>}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Orders</p>
          <h1 className="mt-2 font-display text-3xl font-bold">Today’s orders</h1>
          <p className="mt-1 text-body">
            <span className="font-semibold text-ink">{review}</span> need your decision
            {high > 0 && (
              <>
                {" "}· <span className="font-semibold text-high">{high} high risk</span>
              </>
            )}
          </p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-primary">
          + Import orders
        </button>
      </div>

      <div className="mt-6 flex gap-2" role="tablist" aria-label="Filter orders">
        {(
          [
            ["all", "All"],
            ["review", "Needs decision"],
            ["booked", "Booked & delivered"],
          ] as [Filter, string][]
        ).map(([k, l]) => (
          <button
            key={k}
            role="tab"
            aria-selected={filter === k}
            onClick={() => setFilter(k)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${filter === k ? "bg-ink text-paper" : "bg-white text-muted hover:text-ink"}`}
          >
            {l}
          </button>
        ))}
      </div>

      <ul className="mt-4 space-y-3">
        {shown.map((o) => (
          <li key={o.id}>
            <Link
              href={`/demo/order/${o.id}/`}
              className={`card flex flex-col gap-3 p-4 transition hover:border-ink sm:flex-row sm:items-center sm:gap-6 ${
                justImported.includes(o.id) ? "animate-rise border-accent ring-2 ring-accent/20" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="font-semibold text-ink">{o.id}</span>
                  <span>· {SOURCE_LABEL[o.source]}</span>
                  <span>· {o.receivedAt}</span>
                  {justImported.includes(o.id) && <span className="rounded bg-accent px-1.5 py-0.5 font-semibold text-white">New</span>}
                </div>
                <p className="mt-1 font-semibold">
                  {o.customer} <span className="font-normal text-muted">· {o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}</span>
                </p>
                <p className="truncate text-sm text-body">
                  {o.address.district} › {o.address.thana !== "Unknown" ? o.address.thana : "?"}
                  {o.address.missing.length > 0 && <span className="text-mid"> · Missing: {o.address.missing[0].toLowerCase()}</span>}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                <span className="mr-2 font-semibold">{taka(o.total)}</span>
                <RiskBadge level={o.risk.level} score={o.risk.score} />
                <StatusPill status={o.status} />
              </div>
            </Link>
          </li>
        ))}
        {shown.length === 0 && <li className="card p-8 text-center text-muted">No orders in this view.</li>}
      </ul>

      <ImportModal open={open} onClose={() => setOpen(false)} onImport={onImport} imported={imported} />
    </div>
  );
}
