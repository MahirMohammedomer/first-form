import { useEffect, useState } from "react";
import { useSite } from "../lib/useSite";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { useOffer } from "../context/OfferContext";
import { PhoneIcon, TelegramIcon, WhatsAppIcon } from "./Icons";
import { CountdownInline } from "./Countdown";
import { cn } from "../utils/cn";

/**
 * Mobile-first sticky contact dock.
 *
 * It appears once the hero is behind you, and gets out of the way whenever a
 * section owns the bottom of the screen (the prototype form, the final call to
 * action, the footer) so it never sits on top of a button the visitor wants.
 */
export function FloatingContact() {
  const { t, lang, contact, wa, tg, tel } = useSite();
  const { offer, endsAt } = useOffer();
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    let raf = 0;

    const evaluate = () => {
      raf = 0;
      const past = window.scrollY > window.innerHeight * 0.7;
      if (!past) {
        setVisible(false);
        return;
      }

      // Any of these in view means the dock would cover something important.
      const blockers = ["reviews", "prototype", "contact"]
        .map((id) => document.getElementById(id))
        .filter(Boolean) as HTMLElement[];
      const covered = blockers.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < window.innerHeight - 40 && r.bottom > window.innerHeight * 0.55;
      });

      const footer = document.querySelector("footer");
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 24 : false;

      setVisible(!covered && !nearFooter);
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(evaluate);
    };

    // On phones the dock would sit right on top of the keyboard / focused field.
    const onFocus = (event: FocusEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") setEditing(true);
    };
    const onBlur = () => setEditing(false);

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onBlur);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const shown = visible && !editing;

  return (
    <div
      className={cn(
        "fixed inset-x-4 bottom-4 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:inset-x-auto sm:right-6 sm:bottom-6",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
      aria-hidden={!shown}
    >
      <div className="glass relative flex items-center gap-1.5 rounded-full border border-ink-900/8 p-1.5 shadow-lift">
        {offer && (
          <Link
            to={withLang("/pricing", lang)}
            className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap text-ink-950 shadow-md sm:left-auto sm:right-4 sm:translate-x-0"
          >
            {t.offer.dockBadge} · <CountdownInline endsAt={endsAt} />
          </Link>
        )}
        <span className="hidden pr-1 pl-3 text-[13px] font-medium text-ink-700 sm:inline">{t.floating.label}</span>
        <a
          href={wa(offer?.code)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#25d366] px-4 text-[14px] font-medium text-white transition-transform active:scale-95 sm:flex-none sm:px-4"
          aria-label="WhatsApp"
        >
          <WhatsAppIcon width={18} height={18} />
          <span className="sm:hidden">{t.floating.whatsapp}</span>
        </a>
        <a
          href={tg(offer?.code)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#2aabee] px-4 text-[14px] font-medium text-white transition-transform active:scale-95 sm:flex-none"
          aria-label="Telegram"
        >
          <TelegramIcon width={18} height={18} />
          <span className="sm:hidden">{t.floating.telegram}</span>
        </a>
        <a
          href={tel}
          className="grid h-11 w-11 place-items-center rounded-full bg-ink-950 text-white transition-transform active:scale-95"
          aria-label={`${t.hero.call} ${contact.phoneDisplay}`}
        >
          <PhoneIcon width={18} height={18} />
        </a>
      </div>
    </div>
  );
}
