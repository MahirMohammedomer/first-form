import { cn } from "../utils/cn";
import { Head, Pill, Screen, body, faint, hair, stage } from "./mini/kit";

/**
 * The picture at the top of an inner page.
 *
 * Each service gets a screen that is about *that* service — a school register,
 * a cart, a booking sheet, an operations board, a page list, a shop front — so
 * the page hero says something the heading already says, instead of borrowing a
 * feature card's artwork. Drawn in code from the same kit as everything else,
 * so it stays crisp, weighs nothing and can never break a link.
 *
 * Anything the owner uploads for the page (Images → Page heroes) wins over the
 * drawing.
 */

export type PageArtId =
  | "business-websites"
  | "ecommerce-websites"
  | "booking-systems"
  | "custom-software"
  | "cms"
  | "school-management-system"
  | "mobile-apps"
  | "rolldesk";

const wide = "max-w-[292px] p-3";

/* ----------------------------------------------------------- business site */

function Business() {
  return (
    <Screen className={wide}>
      <Head label="Homepage" tag="Live" tone="green" />

      <div className="flex items-center gap-[5px]">
        <span className="h-[7px] w-[7px] rounded-[2px] bg-ink-950" />
        <span className="text-[9px] font-semibold text-ink-950">Attikem</span>
        <span className="ml-auto flex items-center gap-[6px] text-[8px] text-[#8b8577]">
          <span>Shop</span>
          <span>About</span>
        </span>
        <span className="rounded-full bg-ink-950 px-[7px] py-[3px] text-[8px] font-medium text-white">Quote</span>
      </div>

      <div className="mt-[7px] rounded-[9px] bg-[#e7ecd9] p-[9px]">
        <p className="max-w-[15ch] text-[12px] leading-[1.15] font-semibold tracking-[-0.02em] text-ink-950">
          Warm pieces for Addis homes.
        </p>
        <span className="mt-[7px] inline-block rounded-full bg-ink-950 px-[8px] py-[3px] text-[8px] font-medium text-white">
          Browse the catalogue
        </span>
      </div>

      <div className="mt-[6px] grid grid-cols-2 gap-[5px]">
        {[
          { name: "Sofa", price: "24,000" },
          { name: "Lamp", price: "3,200" },
        ].map((item) => (
          <div key={item.name} className={cn("rounded-[7px] border bg-[#f9f6ee] p-[6px]", hair)}>
            <div className="h-[16px] rounded-[4px] bg-[#dde5d1]" />
            <p className="mt-[4px] text-[8.5px] font-medium text-ink-950">{item.name}</p>
            <p className={cn("text-[8px]", faint)}>{item.price} ETB</p>
          </div>
        ))}
      </div>

      <div className={cn("mt-[7px] flex items-center justify-between border-t pt-[6px] text-[8px]", hair, faint)}>
        <span>WhatsApp · Telegram · Call</span>
        <span className="text-[#3d6b4c]">↑ 42 visits</span>
      </div>
    </Screen>
  );
}

/* -------------------------------------------------------------- e-commerce */

function Ecommerce() {
  return (
    <Screen className={wide}>
      <Head label="Cart" tag="3 items" tone="blue" />

      <div className="space-y-[6px]">
        {[
          { name: "Dining chair", note: "× 2 · 2,400 each", price: "4,800" },
          { name: "Side table", note: "× 1 · teak", price: "3,200" },
        ].map((row) => (
          <div key={row.name} className={cn("flex items-center gap-[7px] border-b pb-[6px]", hair)}>
            <span className="h-[20px] w-[20px] shrink-0 rounded-[5px] bg-[#e7ecd9]" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[9.5px] font-medium text-ink-950">{row.name}</span>
              <span className={cn("block text-[8px]", faint)}>{row.note}</span>
            </span>
            <span className="text-[9.5px] font-medium tabular-nums text-ink-950">{row.price}</span>
          </div>
        ))}
      </div>

      <div className={cn("mt-[7px] flex items-center justify-between text-[8.5px]", faint)}>
        <span>Delivery · Bole</span>
        <span className="tabular-nums">300</span>
      </div>

      <div className={cn("mt-[5px] flex items-baseline justify-between border-t pt-[6px]", hair)}>
        <span className="text-[9px] text-[#3a372f]">Total</span>
        <span className="text-[13px] font-semibold tracking-[-0.02em] tabular-nums text-ink-950">8,300 ETB</span>
      </div>

      <div className="mt-[7px] rounded-[6px] bg-[#2f56d6] py-[6px] text-center text-[9px] font-medium text-white">
        Pay with Telebirr
      </div>
    </Screen>
  );
}

/* --------------------------------------------------------------- bookings */

function Booking() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <Screen className={wide}>
      <Head label="Bookings" tag="Today" tone="green" />

      <div className="flex gap-[3px]">
        {days.map((day, i) => (
          <span
            key={`${day}-${i}`}
            className={cn(
              "flex-1 rounded-[5px] py-[4px] text-center text-[8.5px]",
              i === 3 ? "bg-ink-950 font-medium text-white" : cn("bg-[#f6f2e8]", faint),
            )}
          >
            {day}
          </span>
        ))}
      </div>

      <div className="mt-[7px] space-y-[5px]">
        {[
          { time: "09:30", who: "Hanna · cut & finish", state: "Booked" },
          { time: "11:00", who: "Free · 45 min", state: "Open" },
          { time: "14:30", who: "Free · 45 min", state: "Open" },
        ].map((slot) => (
          <div key={slot.time} className="flex items-center gap-[7px]">
            <span className="text-[9px] font-medium tabular-nums text-ink-950">{slot.time}</span>
            <span className={cn("min-w-0 flex-1 truncate text-[8.5px]", faint)}>{slot.who}</span>
            <Pill tone={slot.state === "Booked" ? "green" : "sand"}>{slot.state}</Pill>
          </div>
        ))}
      </div>

      <div className={cn("mt-[7px] flex items-center justify-between border-t pt-[6px] text-[8px]", hair, faint)}>
        <span>Reminder by SMS</span>
        <span className="text-[#3d6b4c]">No double booking</span>
      </div>
    </Screen>
  );
}

/* --------------------------------------------------------- custom software */

function Software() {
  const bars = [38, 54, 46, 72, 96, 60, 44];
  return (
    <Screen className={wide}>
      <Head label="Operations" tag="Live" tone="green" />

      <div className="flex items-end justify-between">
        <div>
          <p className="text-[26px] leading-none font-semibold tracking-[-0.045em] tabular-nums text-ink-950">128</p>
          <p className={cn("mt-[3px] text-[8.5px]", faint)}>orders this week</p>
        </div>
        <span className="mb-[2px] rounded-full bg-[#e7f1e5] px-[6px] py-[3px] text-[8px] font-medium text-[#3d6b4c]">
          +12%
        </span>
      </div>

      <div className="mt-[8px] flex h-[40px] items-end gap-[3px]">
        {bars.map((height, i) => (
          <span
            key={i}
            style={{ height: `${height}%` }}
            className={cn("flex-1 rounded-[2px]", i === 4 ? "bg-[#2f56d6]" : "bg-[#e9e2d2]")}
          />
        ))}
      </div>

      <div className={cn("mt-[7px] space-y-[5px] border-t pt-[6px]", hair)}>
        <div className="flex items-center justify-between">
          <span className="text-[9px] text-[#3a372f]">Low stock</span>
          <Pill tone="amber">2 items</Pill>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[9px] text-[#3a372f]">Deliveries today</span>
          <span className="text-[9px] font-medium tabular-nums text-[#3d6b4c]">14</span>
        </div>
      </div>
    </Screen>
  );
}

/* -------------------------------------------------------------------- CMS */

function Cms() {
  return (
    <Screen className={wide}>
      <Head label="Pages" tag="1 draft" tone="amber" />

      <div className="space-y-[5px]">
        {[
          { name: "Home", state: "Published" },
          { name: "Pricing", state: "Draft" },
          { name: "FAQ", state: "Published" },
        ].map((page) => (
          <div key={page.name} className={cn("flex items-center gap-[7px] border-b pb-[5px] last:border-0 last:pb-0", hair)}>
            <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] bg-[#f2ede0] text-[8px] text-[#5f5a4e]">
              ¶
            </span>
            <span className="min-w-0 flex-1 text-[9.5px] font-medium text-ink-950">{page.name}</span>
            <Pill tone={page.state === "Draft" ? "amber" : "green"}>{page.state}</Pill>
          </div>
        ))}
      </div>

      <div className={cn("mt-[8px] flex items-center justify-between border-t pt-[6px]", hair)}>
        <span className={cn("text-[8px]", faint)}>Changed 2 min ago</span>
        <span className="rounded-full bg-ink-950 px-[9px] py-[3px] text-[8px] font-medium text-white">Publish</span>
      </div>
    </Screen>
  );
}

/* -------------------------------------------------------- school register */

function School() {
  return (
    <Screen className={wide}>
      <Head label="Grade 8A" tag="32 students" tone="blue" />

      <div className="flex items-end gap-[12px]">
        <div>
          <p className="text-[26px] leading-none font-semibold tracking-[-0.045em] tabular-nums text-ink-950">29</p>
          <p className={cn("mt-[3px] text-[8.5px]", faint)}>present today</p>
        </div>
        <div className="pb-[2px]">
          <p className="text-[14px] leading-none font-semibold tabular-nums text-[#8b6420]">3</p>
          <p className={cn("mt-[3px] text-[8.5px]", faint)}>absent</p>
        </div>
      </div>

      <div className="mt-[8px] flex h-[5px] gap-[2px] overflow-hidden rounded-full">
        <span className="w-[90%] rounded-full bg-[#7fae90]" />
        <span className="flex-1 rounded-full bg-[#e8c98d]" />
      </div>

      <div className={cn("mt-[8px] space-y-[5px] border-t pt-[6px]", hair)}>
        {[
          { name: "Fees collected", value: "82%", good: true },
          { name: "Parent SMS", value: "32 sent", good: true },
          { name: "Marks entered", value: "6 of 8", good: false },
        ].map((row) => (
          <div key={row.name} className="flex items-center justify-between">
            <span className="text-[9px] text-[#3a372f]">{row.name}</span>
            <span className={cn("text-[9px] font-medium tabular-nums", row.good ? "text-[#3d6b4c]" : faint)}>{row.value}</span>
          </div>
        ))}
      </div>

      <div className={cn("mt-[7px] border-t pt-[6px] text-[8px]", hair, faint)}>Works offline · prints a register</div>
    </Screen>
  );
}

/* ------------------------------------------------------------ mobile apps */

function Mobile() {
  return (
    <div className="w-[152px] rounded-[22px] border border-[rgba(23,21,15,0.1)] bg-[#fffdfa] p-[6px] shadow-[0_1px_2px_rgba(23,21,15,0.05),0_20px_40px_-26px_rgba(23,21,15,0.45)]">
      <div className="mx-auto mb-[6px] h-[3px] w-[28px] rounded-full bg-ink-950/12" />
      <div className={cn("overflow-hidden rounded-[16px] border", hair)}>
        <div className="flex items-center justify-between px-[9px] py-[7px]">
          <span className="text-[9.5px] font-semibold text-ink-950">On shift</span>
          <span className="h-[5px] w-[5px] rounded-full bg-emerald-500" />
        </div>

        <div className="mx-[9px] rounded-[9px] bg-[#f6f2e8] p-[8px]">
          <p className="text-[16px] leading-none font-semibold tracking-[-0.03em] tabular-nums text-ink-950">3</p>
          <p className={cn("mt-[2px] text-[8px]", faint)}>skateboards out</p>
          <div className="mt-[6px] flex items-center justify-between text-[8px]">
            <span className="text-[#3d6b4c]">2 due in 10 min</span>
            <span className={faint}>1 overdue</span>
          </div>
        </div>

        <div className="mt-[6px] space-y-[4px] px-[9px]">
          {[
            { name: "Skate 08", time: "54:59 left" },
            { name: "Skate 12", time: "04:12 left" },
          ].map((row) => (
            <div key={row.name} className="flex items-center justify-between">
              <span className="text-[8.5px] font-medium text-ink-950">{row.name}</span>
              <span className={cn("text-[8px] tabular-nums", faint)}>{row.time}</span>
            </div>
          ))}
        </div>

        <div className="mt-[7px] flex gap-[4px] px-[9px]">
          <span className="flex-1 rounded-[5px] bg-ink-950 py-[4px] text-center text-[8px] font-medium text-white">Return</span>
          <span className={cn("flex-1 rounded-[5px] border py-[4px] text-center text-[8px] font-medium text-[#3a372f]", hair)}>Extend</span>
        </div>

        <div className={cn("mt-[8px] flex items-center justify-around border-t px-[9px] py-[6px] text-[7.5px]", hair, faint)}>
          <span className="font-medium text-ink-950">Shift</span>
          <span>Stock</span>
          <span>Sales</span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- rolldesk */

function Rolldesk() {
  return (
    <Screen className={wide}>
      <Head label="Skate 08" tag="Active" tone="green" />

      <div className="flex items-center gap-[11px]">
        <div className="relative h-[52px] w-[52px] shrink-0">
          <svg viewBox="0 0 52 52" className="h-full w-full -rotate-90" aria-hidden>
            <circle cx="26" cy="26" r="21" fill="none" stroke="rgba(23,21,15,0.09)" strokeWidth="4.5" />
            <circle
              cx="26"
              cy="26"
              r="21"
              fill="none"
              stroke="#c0783a"
              strokeWidth="4.5"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={26}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[10px] font-semibold tabular-nums text-ink-950">54:59</span>
        </div>
        <div className="min-w-0">
          <p className="flex items-baseline gap-[3px]">
            <span className="text-[20px] leading-none font-semibold tracking-[-0.04em] tabular-nums text-ink-950">200</span>
            <span className={cn("text-[8.5px]", faint)}>ETB</span>
          </p>
          <p className={cn("mt-[3px] text-[8.5px]", faint)}>60 min · started 10:05</p>
        </div>
      </div>

      <div className="mt-[9px] flex gap-[4px]">
        {["Pause", "+30 min"].map((label) => (
          <span key={label} className={cn("flex-1 rounded-[6px] bg-[#f6f2e8] py-[5px] text-center text-[8.5px] font-medium text-[#3a372f]", body)}>
            {label}
          </span>
        ))}
        <span className="flex-1 rounded-[6px] bg-ink-950 py-[5px] text-center text-[8.5px] font-medium text-white">Return</span>
      </div>

      <div className={cn("mt-[7px] flex items-center justify-between border-t pt-[6px] text-[8px]", hair, faint)}>
        <span>Shift · Selam</span>
        <span>Offline ready</span>
      </div>
    </Screen>
  );
}

const drawings: Record<PageArtId, () => React.JSX.Element> = {
  "business-websites": Business,
  "ecommerce-websites": Ecommerce,
  "booking-systems": Booking,
  "custom-software": Software,
  cms: Cms,
  "school-management-system": School,
  "mobile-apps": Mobile,
  rolldesk: Rolldesk,
};

export function isPageArt(id: string): id is PageArtId {
  return id in drawings;
}

export function PageArt({ id }: { id: PageArtId }) {
  const Screen = drawings[id];
  return (
    <div aria-hidden style={{ background: stage }} className="media-frame grid h-full w-full place-items-center p-[5%]">
      <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[3px] motion-reduce:transform-none">
        <Screen />
      </div>
    </div>
  );
}
