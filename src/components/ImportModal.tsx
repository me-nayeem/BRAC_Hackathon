"use client";

import { useEffect, useState } from "react";
import { ORDERS, type ImportGroup } from "@/lib/data";
import Memo from "./Memo";

const TABS: { k: ImportGroup; l: string; hint: string }[] = [
  { k: "chat", l: "Paste a chat", hint: "Copy a Messenger or WhatsApp order and paste it here." },
  { k: "memo", l: "Photo or screenshot", hint: "Upload a photo of a handwritten memo or an order screenshot. Bangla and English OCR reads it." },
  { k: "csv", l: "Courier CSV", hint: "Upload the order export from your courier merchant panel." },
];

export default function ImportModal({
  open,
  onClose,
  onImport,
  imported,
}: {
  open: boolean;
  onClose: () => void;
  onImport: (g: ImportGroup) => void;
  imported: ImportGroup[];
}) {
  const [tab, setTab] = useState<ImportGroup>("chat");
  const chat = ORDERS.find((o) => o.importGroup === "chat")!;
  const memo = ORDERS.find((o) => o.importGroup === "memo")!;
  const csv = ORDERS.filter((o) => o.importGroup === "csv");
  const [text, setText] = useState(chat.raw);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const done = imported.includes(tab);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="import-title"
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-paper p-6 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Step 1</p>
            <h2 id="import-title" className="mt-1 font-display text-2xl font-bold">
              Import orders
            </h2>
          </div>
          <button onClick={onClose} className="rounded-lg px-3 py-1 text-2xl leading-none text-muted hover:bg-white" aria-label="Close">
            ×
          </button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.k}
              role="tab"
              aria-selected={tab === t.k}
              onClick={() => setTab(t.k)}
              className={`rounded-xl px-2 py-3 text-sm font-semibold ${tab === t.k ? "bg-ink text-paper" : "bg-white text-muted hover:text-ink"}`}
            >
              {t.l}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-body">{TABS.find((t) => t.k === tab)!.hint}</p>

        <div className="mt-4">
          {tab === "chat" && (
            <div>
              <label htmlFor="chat" className="text-sm font-semibold">
                Chat text
              </label>
              <textarea
                id="chat"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                className="mt-2 w-full rounded-xl border border-paper-line bg-white p-3 text-ink focus:border-ink focus:outline-none"
              />
              <p className="mt-1 text-xs text-muted">In this demo, the sample chat above is used whatever you type.</p>
            </div>
          )}
          {tab === "memo" && (
            <div className="rounded-2xl bg-paper-2 p-6">
              <Memo lines={memo.memoLines!} />
              <p className="mt-4 text-center text-xs text-muted">sample-memo.jpg · 1.2 MB (sample photo)</p>
            </div>
          )}
          {tab === "csv" && (
            <div className="overflow-x-auto rounded-2xl border border-paper-line bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-paper-2 text-xs text-muted">
                  <tr>
                    <th className="px-3 py-2">Name</th>
                    <th className="px-3 py-2">Phone</th>
                    <th className="px-3 py-2">Address</th>
                    <th className="px-3 py-2">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {csv.map((o) => (
                    <tr key={o.id} className="border-t border-paper-line">
                      <td className="px-3 py-2">{o.customer}</td>
                      <td className="px-3 py-2">{o.phone}</td>
                      <td className="px-3 py-2">{o.address.raw}</td>
                      <td className="px-3 py-2">{o.total.toLocaleString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="border-t border-paper-line px-3 py-2 text-xs text-muted">steadfast-export.csv · {csv.length} rows (sample file)</p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button onClick={onClose} className="btn-ghost">
            Cancel
          </button>
          <button onClick={() => onImport(tab)} disabled={done} className="btn-primary">
            {done ? "Already imported" : tab === "csv" ? `Import ${csv.length} orders` : "Import and read order →"}
          </button>
        </div>
      </div>
    </div>
  );
}
