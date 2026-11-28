/**
 * Aceternity-style meteors — a few streaks drifting across a dark panel.
 * Positions are deterministic so the layout is stable between renders.
 */
const METEORS = [
  { left: "8%", top: "-4%", delay: "0s", duration: "6s" },
  { left: "23%", top: "-12%", delay: "1.4s", duration: "7.5s" },
  { left: "41%", top: "-2%", delay: "0.6s", duration: "5.2s" },
  { left: "58%", top: "-16%", delay: "2.2s", duration: "8s" },
  { left: "71%", top: "-6%", delay: "1s", duration: "6.6s" },
  { left: "86%", top: "-10%", delay: "3s", duration: "7s" },
  { left: "94%", top: "-20%", delay: "0.3s", duration: "9s" },
];

export function Meteors({ className }: { className?: string }) {
  return (
    <div aria-hidden className={className}>
      {METEORS.map((m) => (
        <span
          key={m.left}
          className="meteor absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-ochre-400 shadow-[0_0_0_1px_rgb(240_181_82/0.12)] before:absolute before:top-1/2 before:h-px before:w-[56px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-ochre-400 before:to-transparent before:content-['']"
          style={{
            left: m.left,
            top: m.top,
            animationDelay: m.delay,
            ["--meteor-duration" as string]: m.duration,
          }}
        />
      ))}
    </div>
  );
}
