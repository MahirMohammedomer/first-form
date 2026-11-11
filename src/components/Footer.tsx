import type { CSSProperties, ReactNode } from "react";
import { useSite } from "../lib/useSite";
import { LangToggle, Logo } from "./Navbar";
import { ArrowRight, MapPin, PhoneIcon, Sparkle, TelegramIcon, WhatsAppIcon } from "./Icons";

type FooterItem = {
  label: string;
  href: string;
  external?: boolean;
  icon?: ReactNode;
};

const containerStyle: CSSProperties = {
  width: "100%",
  maxWidth: 1280,
  marginLeft: "auto",
  marginRight: "auto",
  paddingLeft: "clamp(20px, 4vw, 48px)",
  paddingRight: "clamp(20px, 4vw, 48px)",
};

const footerStyle: CSSProperties = {
  position: "relative",
  isolation: "isolate",
  overflow: "hidden",
  borderTop: "1px solid rgba(10, 10, 11, 0.08)",
  background: "#f8f7f1",
  color: "#141416",
};

const glowStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  background:
    "radial-gradient(circle at 82% 0%, rgba(219, 230, 255, 0.5), transparent 42%), radial-gradient(circle at 0% 100%, rgba(255, 214, 165, 0.35), transparent 45%)",
};

const topRowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
};

const topLinksStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px 28px",
  marginTop: 40,
};

const topLinkStyle: CSSProperties = {
  fontSize: 13,
  fontWeight: 600,
  color: "#4b4b55",
  textDecoration: "none",
};

const brandStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  marginTop: 56,
};

const eyebrowStyle: CSSProperties = {
  margin: 0,
  fontSize: 11,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.2em",
  color: "#2f56d6",
};

const headlineStyle: CSSProperties = {
  margin: "12px 0 0",
  maxWidth: 680,
  fontSize: "clamp(26px, 4vw, 34px)",
  fontWeight: 600,
  lineHeight: 1.15,
  letterSpacing: "-0.03em",
  color: "#0a0a0b",
};

const taglineStyle: CSSProperties = {
  margin: "12px 0 0",
  maxWidth: 560,
  fontSize: 14,
  lineHeight: 1.7,
  color: "#4b4b55",
};

const ctaStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  height: 44,
  marginTop: 24,
  padding: "0 20px",
  borderRadius: 9999,
  background: "#0a0a0b",
  color: "#ffffff",
  fontSize: 14,
  fontWeight: 600,
  textDecoration: "none",
  boxShadow: "0 8px 24px -12px rgba(10, 10, 11, 0.35)",
};

const dividerStyle: CSSProperties = {
  height: 1,
  marginTop: 56,
  background: "rgba(10, 10, 11, 0.10)",
};

const columnsStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: 32,
  paddingTop: 40,
};

const columnTitleStyle: CSSProperties = {
  margin: 0,
  fontSize: 11,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.18em",
  color: "#6b6b76",
};

const columnListStyle: CSSProperties = {
  display: "grid",
  gap: 10,
  margin: "16px 0 0",
  padding: 0,
  listStyle: "none",
};

const columnLinkStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  fontSize: 14,
  fontWeight: 600,
  color: "#0a0a0b",
  textDecoration: "none",
};

const artBandStyle: CSSProperties = {
  position: "relative",
  height: "clamp(280px, 30vw, 360px)",
  marginTop: 56,
  overflow: "hidden",
};

const bandGlowStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  background:
    "linear-gradient(to top, rgba(255, 205, 225, 0.75) 0%, rgba(205, 224, 255, 0.45) 35%, rgba(248, 247, 241, 0) 75%)",
  zIndex: 0,
};

const artFadeStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  background:
    "linear-gradient(to bottom, #f8f7f1 0%, rgba(248, 247, 241, 0.35) 38%, rgba(248, 247, 241, 0) 70%)",
  zIndex: 0,
};

const watercolorImageStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
  objectPosition: "center bottom",
  opacity: 0.8,
  mixBlendMode: "multiply",
  pointerEvents: "none",
  zIndex: 0,
};

const wordmarkStyle: CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: "-0.02em",
  textAlign: "center",
  fontSize: "clamp(64px, 13vw, 190px)",
  lineHeight: 0.8,
  fontWeight: 600,
  letterSpacing: "-0.045em",
  color: "rgba(10, 10, 11, 0.90)",
  whiteSpace: "nowrap",
  pointerEvents: "none",
  userSelect: "none",
  zIndex: 1,
};

const legalRowStyle: CSSProperties = {
  ...containerStyle,
  position: "relative",
  zIndex: 2,
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "space-between",
  gap: 16,
  height: "100%",
  paddingBottom: 16,
};

const legalTextStyle: CSSProperties = {
  margin: 0,
  fontSize: 11,
  fontWeight: 600,
  color: "#4b4b55",
};

const madeStyle: CSSProperties = {
  ...legalTextStyle,
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
};

function FooterColumn({ title, items }: { title: string; items: FooterItem[] }) {
  return (
    <nav aria-label={title} style={{ minWidth: 0 }}>
      <p style={columnTitleStyle}>{title}</p>
      <ul style={columnListStyle}>
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              style={columnLinkStyle}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const { t, contact, wa, tg, tel, images } = useSite();

  const topLinks: FooterItem[] = [
    { href: "#work", label: t.nav.work },
    { href: "#services", label: t.nav.services },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#why", label: t.nav.why },
    { href: "#faq", label: t.nav.faq },
    { href: "#reviews", label: t.reviews.eyebrow },
    { href: "#contact", label: t.nav.contact },
  ];

  const menuItems: FooterItem[] = [
    { href: "#work", label: t.nav.work },
    { href: "#services", label: t.nav.services },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#why", label: t.nav.why },
    { href: "#faq", label: t.nav.faq },
    { href: "#reviews", label: t.reviews.eyebrow },
  ];

  const connectItems: FooterItem[] = [
    {
      href: wa(),
      label: t.footer.whatsapp,
      external: true,
      icon: <WhatsAppIcon width={14} height={14} style={{ color: "#25d366" }} />,
    },
    {
      href: tg(),
      label: t.footer.telegram,
      external: true,
      icon: <TelegramIcon width={14} height={14} style={{ color: "#2aabee" }} />,
    },
    {
      href: tel,
      label: contact.phoneDisplay,
      icon: <PhoneIcon width={14} height={14} style={{ color: "#2f56d6" }} />,
    },
  ];

  const contactItems: FooterItem[] = [
    {
      href: "#contact",
      label: t.nav.contact,
      icon: <MapPin width={14} height={14} style={{ color: "#2f56d6" }} />,
    },
    {
      href: "#contact",
      label: t.footer.location,
      icon: <MapPin width={14} height={14} style={{ color: "#2f56d6" }} />,
    },
    {
      href: "#prototype",
      label: t.footer.cta,
      icon: <Sparkle width={14} height={14} style={{ color: "#d97706" }} />,
    },
  ];

  return (
    <footer style={footerStyle}>
      <div style={glowStyle} aria-hidden />

      <div style={{ ...containerStyle, position: "relative", zIndex: 2, paddingTop: 56, paddingBottom: 0 }}>
        <div style={topRowStyle}>
          <Logo className="max-w-[150px]" />
          <LangToggle compact />
        </div>

        <nav aria-label={t.a11y.footerNav} style={topLinksStyle}>
          {topLinks.map((link) => (
            <a key={`${link.href}-${link.label}`} href={link.href} style={topLinkStyle}>
              {link.label}
            </a>
          ))}
        </nav>

        <div style={brandStyle}>
          <p style={eyebrowStyle}>{t.footer.eyebrow}</p>
          <p style={headlineStyle}>{t.footer.headline}</p>
          <p style={taglineStyle}>{t.footer.tagline}</p>
          <a href="#prototype" style={ctaStyle}>
            <Sparkle width={15} height={15} style={{ color: "#fcd34d" }} />
            {t.footer.cta}
            <ArrowRight width={15} height={15} />
          </a>
        </div>

        <div style={dividerStyle} />

        <div style={columnsStyle}>
          <FooterColumn title={t.footer.explore} items={menuItems} />
          <FooterColumn title={t.footer.connect} items={connectItems} />
          <FooterColumn title={t.footer.contact} items={contactItems} />
        </div>
      </div>

      <div style={artBandStyle}>
        <img src={images.footer?.url || "/footer-watercolor.jpg"} alt={t.images.footerAlt || ""} aria-hidden={!t.images.footerAlt} style={watercolorImageStyle} />
        <div style={artFadeStyle} aria-hidden />
        <div style={bandGlowStyle} aria-hidden />
        <div style={wordmarkStyle} aria-hidden>
          {t.footer.wordmark}
        </div>

        <div style={legalRowStyle}>
          <p style={legalTextStyle}>{t.footer.rights}</p>
          <p style={madeStyle}>
            <span
              style={{
                display: "grid",
                width: 20,
                height: 20,
                placeItems: "center",
                borderRadius: 9999,
                background: "#0a0a0b",
                color: "#ffffff",
              }}
              aria-hidden
            >
              <Sparkle width={10} height={10} style={{ color: "#fcd34d" }} />
            </span>
            {t.footer.made}
          </p>
        </div>
      </div>
    </footer>
  );
}
