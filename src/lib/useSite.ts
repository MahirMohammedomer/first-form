import { useMemo } from "react";
import { useLang } from "../context/LanguageContext";
import { useCMS } from "../context/CMSContext";
import { telLink, tgLink, tgMessage, waLink, waMessage } from "./links";

/**
 * Everything a section needs from the CMS, in one call:
 * the copy for the active language, the contact details and ready-made links.
 */
export function useSite() {
  const { t, lang } = useLang();
  const { config, images, projects, packages, faqs, ready, live, error, refresh } = useCMS();

  return useMemo(
    () => ({
      t,
      lang,
      config,
      images,
      projects,
      packages,
      faqs,
      ready,
      live,
      error,
      refresh,
      contact: config.contact,
      wa: (code?: string | null) => waLink(config.contact, t, code),
      tg: (code?: string | null) => tgLink(config.contact, t, code),
      /** links that carry an exact message (the form builds one) */
      waWith: (text: string) => waMessage(config.contact, text),
      tgWith: (text: string) => tgMessage(config.contact, text),
      tel: telLink(config.contact),
    }),
    [t, lang, config, images, projects, packages, faqs, ready, live, error, refresh],
  );
}
