"use client";

import Link from "next/link";
import { useState } from "react";
import { DELIVERY_FEE, SELLER, taka, type Order, type RiskLevel } from "@/lib/data";
import { useDemo } from "@/lib/store";

const SUGGEST: Record<RiskLevel, "approve" | "sms" | "fee"> = { low: "approve", medium: "sms", high: "fee" };

export default function Decision({ order }: { order: Order }) {
  const { setStatus, orders } = useDemo();
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [replied, setReplied] = useState(false);
  const nextReview = orders.find((o) => o.status === "review" && o.id !== order.id);
  const itemsText = order.items.map((i) => `${i.name} ×${i.qty}`).join(", ");
  const needsAddress = order.address.missing.length > 0;

  if (order.status === "review") {
    const s = SUGGEST[order.risk.level];
    const options = [
      { k: "approve" as const, t: "Approve & book courier", d: "Send it now through your courier.", go: () => setStatus(order.id, "booked") },
      { k: "sms" as const, t: "Send SMS to confirm", d: needsAddress ? "Ask the buyer to confirm and send the missing address." : "Ask the buyer to confirm by reply.", go: () => setStatus(order.id, "sms_sent") },
      { k: "fee" as const, t: `Ask ${taka(DELIVERY_FEE)} delivery fee upfront`, d: "Ship after the buyer pays only the delivery charge.", go: () => setStatus(order.id, "awaiting_fee") },
    ];
    return (
      <section className="card border-ink p-5 sm:p-6">
        <p className="eyebrow">Step 4 · You decide</p>
        <h2 className="mt-2 font-display text-2xl font-bold">What should happen to this order?</h2>
        <p className="mt-1 text-body">Nishchit suggests an action. It never cancels an order on its own.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {options.map((o) => (
            <button
              key={o.k}
              onClick={o.go}
              className={`group rounded-2xl border-2 p-4 text-left transition hover:-translate-y-0.5 ${
                o.k === s ? "border-accent bg-accent-soft" : "border-paper-line bg-white hover:border-ink"
              }`}
            >
              {o.k === s && <span className="mb-2 inline-block rounded bg-accent px-2 py-0.5 text-xs font-semibold text-white">Suggested</span>}
              <span className="block font-display text-lg font-bold">{o.t}</span>
              <span className="mt-1 block text-sm text-body">{o.d}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 text-sm">
          {confirmCancel ? (
            <span className="flex flex-wrap items-center gap-3">
              <span className="text-body">Cancel this order?</span>
              <button onClick={() => setStatus(order.id, "cancelled")} className="font-semibold text-high hover:underline">
                Yes, cancel it
              </button>
              <button onClick={() => setConfirmCancel(false)} className="font-semibold text-muted hover:underline">
                Keep it
              </button>
            </span>
          ) : (
            <button onClick={() => setConfirmCancel(true)} className="font-semibold text-muted hover:text-high">
              Cancel order instead
            </button>
          )}
        </div>
      </section>
    );
  }

  if (order.status === "sms_sent" || order.status === "awaiting_fee") {
    const isSms = order.status === "sms_sent";
    const msg = isSms
      ? `প্রিয় ${order.customer}, ${SELLER.name} থেকে আপনার অর্ডার: ${itemsText}, মোট ${taka(order.total)} (ক্যাশ অন ডেলিভারি)। নিশ্চিত করতে 1 লিখে উত্তর দিন${needsAddress ? " এবং বাসা ও রোড নম্বর লিখুন" : ""}।`
      : `প্রিয় ${order.customer}, আপনার অর্ডার (${itemsText}) নিশ্চিত করতে ডেলিভারি চার্জ ${taka(DELIVERY_FEE)} অগ্রিম bKash-এ পাঠান। বাকি ${taka(order.total - DELIVERY_FEE)} পণ্য হাতে পেয়ে দেবেন। — ${SELLER.name}`;
    const reply = isSms ? order.buyerReply ?? "1" : `Sent ${taka(DELIVERY_FEE)} · TrxID 9K7X2M`;
    return (
      <section className="card grid gap-6 p-5 sm:p-6 md:grid-cols-[1fr_320px]">
        <div>
          <p className="eyebrow">Step 4 · Waiting for the buyer</p>
          <h2 className="mt-2 font-display text-2xl font-bold">{isSms ? "Confirmation SMS sent" : "Delivery fee requested"}</h2>
          <p className="mt-2 text-body">
            {isSms
              ? "Nishchit sent this SMS automatically. When the buyer replies, the order and address update by themselves."
              : "The order ships once the buyer pays the delivery charge. If the AI was wrong about this buyer, they only pay the delivery fee early."}
          </p>
          {!replied ? (
            <button onClick={() => setReplied(true)} className="btn-dark mt-5">
              {isSms ? "Simulate buyer reply" : "Simulate fee received"}
            </button>
          ) : (
            <div className="mt-5 animate-rise rounded-2xl bg-low-soft p-4">
              <p className="font-semibold text-low">✓ {isSms ? "Buyer confirmed" : "Delivery fee received"}</p>
              {isSms && order.confirmedAddress && (
                <p className="mt-1 text-sm text-ink">
                  Address updated: <span className="font-semibold">{order.confirmedAddress}</span>
                </p>
              )}
              <button onClick={() => setStatus(order.id, "booked")} className="btn-primary mt-4">
                Book courier →
              </button>
            </div>
          )}
          <p className="mt-4 text-xs text-muted">Simulated in this prototype. Real SMS sending is built in the build week.</p>
        </div>
        <Phone messages={[{ from: "seller", text: msg }, ...(replied ? [{ from: "buyer" as const, text: reply }] : [])]} />
      </section>
    );
  }

  if (order.status === "booked") {
    return (
      <section className="card border-low p-5 sm:p-6">
        <p className="eyebrow text-low">Done</p>
        <h2 className="mt-2 font-display text-2xl font-bold">Courier booked</h2>
        <p className="mt-2 text-body">
          Booked with Steadfast · tracking <span className="font-semibold text-ink">SFC-{order.id.slice(3)}-2612</span>{" "}
          <span className="text-xs text-muted">(simulated)</span>
        </p>
        {order.confirmedAddress && <p className="mt-1 text-sm text-body">Delivering to: {order.confirmedAddress}</p>}
        <p className="mt-3 text-sm text-body">After delivery, Nishchit checks whether its risk score was right and adds the result to your savings report.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {nextReview && (
            <Link href={`/demo/order/${nextReview.id}/`} className="btn-primary">
              Next order to review →
            </Link>
          )}
          <Link href="/demo/dashboard/" className={nextReview ? "btn-ghost" : "btn-primary"}>
            See your savings
          </Link>
        </div>
      </section>
    );
  }

  if (order.status === "delivered") {
    return (
      <section className="card p-5 sm:p-6">
        <h2 className="font-display text-xl font-bold">Delivered and paid</h2>
        <p className="mt-1 text-body">Nishchit marked this order low risk, and it was delivered. The prediction was right.</p>
      </section>
    );
  }

  return (
    <section className="card p-5 sm:p-6">
      <h2 className="font-display text-xl font-bold">You cancelled this order</h2>
      <button onClick={() => setStatus(order.id, "review")} className="mt-3 font-semibold text-accent hover:underline">
        Undo
      </button>
    </section>
  );
}

function Phone({ messages }: { messages: { from: "seller" | "buyer"; text: string }[] }) {
  return (
    <div className="mx-auto w-full max-w-[300px] rounded-[2.2rem] border-[10px] border-ink bg-paper-2 p-3 shadow-xl" aria-label="Phone preview of the SMS conversation">
      <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-ink/20" aria-hidden />
      <p className="text-center text-xs font-semibold text-muted">SMS · {SELLER.name}</p>
      <div className="mt-3 space-y-3 pb-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === "buyer" ? "justify-end" : "justify-start"}`}>
            <p
              className={`max-w-[88%] animate-rise rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                m.from === "buyer" ? "rounded-br-sm bg-accent text-white" : "rounded-bl-sm bg-white font-bn text-ink"
              }`}
            >
              {m.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
