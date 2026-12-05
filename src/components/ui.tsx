import { LEVEL_LABEL, STATUS_LABEL, type RiskLevel, type Status } from "@/lib/data";

const LEVEL_STYLE: Record<RiskLevel, string> = {
  low: "bg-low-soft text-low border-low/30",
  medium: "bg-mid-soft text-mid border-mid/30",
  high: "bg-high-soft text-high border-high/30",
};

const LEVEL_DOT: Record<RiskLevel, string> = { low: "bg-low", medium: "bg-mid", high: "bg-high" };

export function RiskBadge({ level, score }: { level: RiskLevel; score?: number }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${LEVEL_STYLE[level]}`}>
      <span className={`h-2 w-2 rounded-full ${LEVEL_DOT[level]}`} aria-hidden />
      {LEVEL_LABEL[level]}
      {score !== undefined && <span className="font-normal opacity-80">· {score}</span>}
    </span>
  );
}

const STATUS_STYLE: Record<Status, string> = {
  review: "bg-accent-soft text-accent-deep",
  sms_sent: "bg-mid-soft text-mid",
  awaiting_fee: "bg-mid-soft text-mid",
  booked: "bg-low-soft text-low",
  delivered: "bg-paper-2 text-muted",
  cancelled: "bg-paper-2 text-muted line-through",
};

export function StatusPill({ status }: { status: Status }) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[status]}`}>
      {STATUS_LABEL[status]}
    </span>
  );
}

export function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-xl font-bold ${dark ? "text-paper" : "text-ink"}`}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-sm text-white" aria-hidden>
        ✓
      </span>
      <span className={compact ? "hidden sm:inline" : ""}>Nishchit</span>
      <span className={`font-bn text-base font-semibold ${dark ? "text-accent-bright" : "text-accent"} ${compact ? "hidden md:inline" : ""}`}>নিশ্চিত</span>
    </span>
  );
}

const STEPS = ["Import orders", "AI reads & checks", "Risk score + reasons", "You decide"];

export function StepBar({ current }: { current: 1 | 2 | 3 | 4 }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm" aria-label="Demo steps">
      {STEPS.map((s, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <li key={s} className="flex items-center gap-2">
            <span
              className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${
                active ? "bg-accent text-white" : done ? "bg-ink text-paper" : "bg-paper-2 text-muted"
              }`}
              aria-current={active ? "step" : undefined}
            >
              {done ? "✓" : n}
            </span>
            <span className={active ? "font-semibold text-ink" : done ? "text-ink" : "text-muted"}>{s}</span>
            {n < STEPS.length && <span className="mx-1 hidden h-px w-6 bg-paper-line sm:block" aria-hidden />}
          </li>
        );
      })}
    </ol>
  );
}
