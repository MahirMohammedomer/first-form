import { useEffect, useState } from "react";
import { CMSProvider } from "./context/CMSContext";
import { LanguageProvider } from "./context/LanguageContext";
import { OfferProvider } from "./context/OfferContext";
import { AuthProvider } from "./context/AuthContext";
import { useSite } from "./lib/useSite";
import { sectionOn } from "./lib/cms";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Proof } from "./components/Proof";
import { Showcase } from "./components/Showcase";
import { Features } from "./components/Features";
import { Process } from "./components/Process";
import { Trust } from "./components/Trust";
import { Reviews } from "./components/Reviews";
import { Pricing } from "./components/Pricing";
import { Compare } from "./components/Compare";
import { Why } from "./components/Why";
import { FAQ } from "./components/FAQ";
import { PrototypeForm } from "./components/PrototypeForm";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { FloatingContact } from "./components/FloatingContact";
import { NotFound } from "./components/NotFound";
import { isAdminLoginPath, isAdminPath } from "./lib/adminPath";
import { AdminLogin } from "./pages/AdminLogin";
import { AdminDashboard } from "./pages/AdminDashboard";

export function MainSite() {
  const { config } = useSite();
  const on = (key: Parameters<typeof sectionOn>[1]) => sectionOn(config, key);

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Proof />
        {on("showcase") && <Showcase />}
        {on("features") && <Features />}
        {on("process") && <Process />}
        {on("trust") && <Trust />}
        {on("reviews") && <Reviews />}
        {on("pricing") && <Pricing />}
        {on("compare") && <Compare />}
        {on("why") && <Why />}
        {on("faq") && <FAQ />}
        {on("prototype") && <PrototypeForm />}
        {on("cta") && <CTA />}
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}

function AdminRoutes({ pathname }: { pathname: string }) {
  return isAdminLoginPath(pathname) ? <AdminLogin /> : <AdminDashboard />;
}

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [pathname, setPathname] = useState("/");

  useEffect(() => {
    const sync = () => setPathname(window.location.pathname);
    sync();
    setMounted(true);
    window.addEventListener("popstate", sync);
    window.addEventListener("ff:navigate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("ff:navigate", sync);
    };
  }, []);

  if (!mounted) return null;

  const adminRoute = isAdminPath(pathname);
  const home = pathname === "/" || pathname === "";

  return (
    <CMSProvider>
      <LanguageProvider>
        <OfferProvider>
          {adminRoute ? (
            <AuthProvider>
              <AdminRoutes pathname={pathname} />
            </AuthProvider>
          ) : home ? (
            <MainSite />
          ) : (
            <NotFound />
          )}
        </OfferProvider>
      </LanguageProvider>
    </CMSProvider>
  );
}
