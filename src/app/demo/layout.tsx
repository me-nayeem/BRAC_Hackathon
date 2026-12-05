import DemoShell from "@/components/DemoShell";
import { DemoProvider } from "@/lib/store";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <DemoShell>{children}</DemoShell>
    </DemoProvider>
  );
}
