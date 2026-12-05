"use client";

// Demo state lives only in the browser (React state). Nothing is sent anywhere.
import { createContext, useContext, useMemo, useState } from "react";
import { ORDERS, type ImportGroup, type Order, type Status } from "./data";

interface DemoState {
  orders: Order[]; // visible orders, newest first
  imported: ImportGroup[];
  seen: string[]; // orders whose "AI reading" animation has played
  lastBooked: string | null;
  importGroup: (g: ImportGroup) => string[];
  setStatus: (id: string, s: Status) => void;
  markSeen: (id: string) => void;
  reset: () => void;
}

const Ctx = createContext<DemoState | null>(null);

function initial() {
  return ORDERS.map((o) => ({ ...o }));
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [all, setAll] = useState<Order[]>(initial);
  const [imported, setImported] = useState<ImportGroup[]>([]);
  const [seen, setSeen] = useState<string[]>([]);
  const [lastBooked, setLastBooked] = useState<string | null>(null);

  const value = useMemo<DemoState>(() => {
    const visible = all
      .filter((o) => !o.importGroup || imported.includes(o.importGroup))
      .sort((a, b) => b.id.localeCompare(a.id));
    return {
      orders: visible,
      imported,
      seen,
      lastBooked,
      importGroup: (g) => {
        setImported((prev) => (prev.includes(g) ? prev : [...prev, g]));
        return all.filter((o) => o.importGroup === g).map((o) => o.id);
      },
      setStatus: (id, s) => {
        setAll((prev) => prev.map((o) => (o.id === id ? { ...o, status: s } : o)));
        if (s === "booked") setLastBooked(id);
      },
      markSeen: (id) => setSeen((prev) => (prev.includes(id) ? prev : [...prev, id])),
      reset: () => {
        setAll(initial());
        setImported([]);
        setSeen([]);
        setLastBooked(null);
      },
    };
  }, [all, imported, seen, lastBooked]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDemo must be used inside DemoProvider");
  return v;
}

export function useOrder(id: string) {
  const { orders } = useDemo();
  return orders.find((o) => o.id === id);
}
