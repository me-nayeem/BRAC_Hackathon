import Link from "next/link";
import { Logo, RiskBadge } from "@/components/ui";

const STATS = [
  { n: "80–90%", l: "of online orders in Bangladesh are cash on delivery" },
  { n: "20–30%", l: "of COD parcels come back unpaid" },
  { n: "৳75,000", l: "a seller with 100 orders a day can lose each month (example)" },
];

const STEPS = [
  { t: "Import orders", d: "Paste a Messenger chat, upload the courier CSV, or snap a photo of a handwritten memo. Bangla and English OCR reads it." },
  { t: "AI reads and checks", d: "Items, phone and address are pulled out. The address is matched to a real district, thana and area, and gaps are flagged." },
  { t: "Risk score, with reasons", d: "Automatic rule checks and a trained model give every order a return-risk score you can understand." },
  { t: "You decide", d: "Approve and book the courier, send an SMS to confirm, or ask the delivery fee upfront. Nishchit never cancels an order on its own." },
];

const DIFF = [
  { t: "Explains every score", d: "“No house number · 1 of 3 parcels returned · ordered at 2 AM.” Not a black box." },
  { t: "The seller stays in control", d: "AI suggests, you decide. A wrong guess costs a buyer the delivery fee upfront, not the order." },
  { t: "Learns from real outcomes", d: "Every delivered or returned parcel checks the prediction, and accuracy is shown openly." },
];

const PLANS = [
  { n: "Free", p: "৳0", d: "Up to 100 orders a month · risk score and address check" },
  { n: "Growth", p: "৳499/mo", d: "Up to 1,000 orders · courier booking and dashboard" },
  { n: "Scale", p: "৳1/order", d: "Above 1,000 orders · SMS confirmations" },
];

export default function Home() {
  return (
    <div>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <Logo />
        <nav className="flex items-center gap-2 text-sm font-semibold sm:gap-6">
          <a href="#how" className="hidden text-muted hover:text-ink sm:inline">How it works</a>
          <a href="#pricing" className="hidden text-muted hover:text-ink sm:inline">Pricing</a>
          <Link href="/demo/" className="btn-dark px-4 py-2 text-sm">Try the demo</Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-8 lg:grid-cols-[1.1fr_1fr] lg:pt-14">
        <div className="animate-rise">
          <p className="eyebrow">Back-office automation for small online sellers</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
            Stop paying for parcels that come back.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
            Nishchit reads every cash-on-delivery order, checks the address, flags the risky ones with clear reasons, and lets you decide before anything ships.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/demo/" className="btn-primary text-base">Try the live demo →</Link>
            <a href="#how" className="btn-ghost text-base">How it works</a>
          </div>
          <p className="mt-4 text-sm text-muted">Takes about one minute · no sign-up · sample data</p>
        </div>

        {/* Hero preview card */}
        <div className="card animate-rise p-5 shadow-[0_20px_60px_-30px_rgba(18,38,58,0.45)] [animation-delay:120ms] sm:p-6">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>New order · Messenger · 2:14 AM</span>
            <span>NS-1047</span>
          </div>
          <div className="mt-3 rounded-2xl rounded-tl-sm bg-paper-2 px-4 py-3 text-sm italic text-ink">
            “bhai 2ta kurti M size, mirpur 10 golir vitore masjid er pase, 01712xxx482, cash on delivery”
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-paper-line p-3">
              <p className="text-xs text-muted">Items</p>
              <p className="font-semibold">Kurti × 2 · size M</p>
            </div>
            <div className="rounded-xl border border-paper-line p-3">
              <p className="text-xs text-muted">Address</p>
              <p className="font-semibold">Dhaka › Mirpur › Sec 10</p>
              <p className="text-xs font-semibold text-mid">Missing: house number</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-mid-soft p-3">
            <RiskBadge level="medium" score={62} />
            <span className="text-sm font-semibold text-mid">Suggested: SMS to confirm</span>
          </div>
          <ul className="mt-3 space-y-1 text-sm text-body">
            <li>• No house or road number</li>
            <li>• 1 of 3 past parcels returned</li>
            <li>• Ordered at 2:14 AM</li>
          </ul>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-ink py-16 text-paper">
        <div className="mx-auto max-w-6xl px-4">
          <p className="eyebrow text-accent-bright">The problem</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-bold sm:text-4xl">
            Small sellers type orders by hand, call every buyer, and still lose money on returns.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.n} className="border-t-2 border-accent-bright pt-4">
                <p className="font-display text-4xl font-bold">{s.n}</p>
                <p className="mt-2 text-paper/80">{s.l}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-paper/60">Sources: eGrow (2026), EasySell (2026), Pathao courier rate card. The ৳75,000 figure is an illustrative example.</p>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-6 px-4 py-16">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">From a messy chat to a safe shipment</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <div key={s.t} className="card p-6">
              <p className="font-display text-sm font-bold text-accent">0{i + 1}</p>
              <h3 className="mt-2 font-display text-xl font-bold">{s.t}</h3>
              <p className="mt-2 text-body">{s.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DIFF.map((d) => (
            <div key={d.t} className="rounded-2xl bg-paper-2 p-6">
              <h3 className="font-display text-lg font-bold">{d.t}</h3>
              <p className="mt-2 text-body">{d.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-6 px-4 pb-16">
        <p className="eyebrow">Pricing (proposed)</p>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Pay a little to stop losing a lot</h2>
        <p className="mt-3 max-w-2xl text-body">One prevented return saves ৳70–130 in courier fees, about 100 orders’ worth of Nishchit fees.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {PLANS.map((p) => (
            <div key={p.n} className="card p-6">
              <p className="font-semibold text-accent">{p.n}</p>
              <p className="mt-1 font-display text-3xl font-bold">{p.p}</p>
              <p className="mt-2 text-body">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-accent p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">See one order go through Nishchit</h2>
            <p className="mt-2 text-white/90">Import a chat, watch the AI read it, and decide what happens next.</p>
          </div>
          <Link href="/demo/" className="btn bg-white text-accent-deep hover:bg-paper">Start the demo →</Link>
        </div>
      </section>

      <footer className="border-t border-paper-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            <span className="font-semibold text-ink">Team No_Space</span> · SUST · Aethermind 2026 · Category 2.5 Industry &amp; Enterprise Automation
          </p>
          <p>Supports UN SDG Target 8.3 · Round 1 prototype, sample data</p>
        </div>
      </footer>
    </div>
  );
}
