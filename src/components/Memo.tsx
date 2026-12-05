// A drawn stand-in for a photo of a handwritten order memo (no real image needed).
export default function Memo({ lines, scanning = false }: { lines: string[]; scanning?: boolean }) {
  return (
    <div
      className="relative mx-auto max-w-sm -rotate-1 overflow-hidden rounded-md border border-[#E5DCC3] bg-[#FFFCF2] px-6 py-5 shadow-md"
      style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 35px, #D9E4F2 36px)" }}
      role="img"
      aria-label={`Photo of a handwritten order memo: ${lines.join(", ")}`}
    >
      <div className="absolute bottom-0 left-10 top-0 w-px bg-[#F2B8B8]" aria-hidden />
      <div className="pl-6">
        {lines.map((l) => (
          <p key={l} className="font-hand text-2xl leading-9 text-[#1F3A8A]">
            {l}
          </p>
        ))}
      </div>
      {scanning && (
        <div className="pointer-events-none absolute inset-x-0 h-10 animate-scan bg-gradient-to-b from-transparent via-accent-bright/30 to-transparent" aria-hidden />
      )}
    </div>
  );
}
