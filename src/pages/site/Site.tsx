import { useEffect } from "react";
import { applySeo, notFoundSeo, seoFor } from "../../lib/seo";
import { useSite } from "../../lib/useSite";
import { useRouter } from "../../lib/router";
import { Navbar } from "../../components/Navbar";
import { MotionChrome } from "../../components/MotionChrome";
import { Footer } from "../../components/Footer";
import { FloatingContact } from "../../components/FloatingContact";
import { NotFound } from "../../components/NotFound";
import { HomePage } from "./HomePage";
import { ServicePage } from "./ServicePage";
import { ServicesPage } from "./ServicesPage";
import { CaseRolldeskPage, WorkPage } from "./WorkPage";
import { AboutPage, ContactPage, FaqPage, PricingPage } from "./SimplePages";

/** Head tags for the current route — one place, one source. */
function Seo() {
  const { route } = useRouter();
  const { t } = useSite();

  useEffect(() => {
    applySeo(route ? seoFor(route, t.pages) : notFoundSeo("en"));
  }, [route, t]);

  return null;
}

function RouteBody() {
  const { route } = useRouter();
  if (!route) return <NotFound />;

  switch (route.key) {
    case "home":
      return <HomePage />;
    case "services":
      return <ServicesPage />;
    case "service":
      return <ServicePage route={route} />;
    case "work":
      return <WorkPage />;
    case "case-rolldesk":
      return <CaseRolldeskPage />;
    case "pricing":
      return <PricingPage />;
    case "about":
      return <AboutPage />;
    case "faq":
      return <FaqPage />;
    case "contact":
      return <ContactPage />;
    default:
      return <NotFound />;
  }
}

export function Site() {
  return (
    <>
      <MotionChrome />
      <Navbar />
      <main id="main">
        <RouteBody />
      </main>
      <Footer />
      <FloatingContact />
      <Seo />
    </>
  );
}
