import { useEffect, useState } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { OfferProvider } from "./context/OfferContext";
import { AuthProvider } from "./context/AuthContext";
import { CMSProvider } from "./context/CMSContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Proof } from "./components/Proof";
import { Showcase } from "./components/Showcase";
import { Features } from "./components/Features";
import { Process } from "./components/Process";
import { Trust } from "./components/Trust";
import { Pricing } from "./components/Pricing";
import { Compare } from "./components/Compare";
import { Why } from "./components/Why";
import { FAQ } from "./components/FAQ";
import { PrototypeForm } from "./components/PrototypeForm";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { FloatingContact } from "./components/FloatingContact";
import { AdminLogin } from "./pages/AdminLogin";
import { AdminDashboard } from "./pages/AdminDashboard";

function MainSite() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Proof />
        <Showcase />
        <Features />
        <Process />
        <Trust />
        <Pricing />
        <Compare />
        <Why />
        <FAQ />
        <PrototypeForm />
        <CTA />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [pathname, setPathname] = useState(
    typeof window !== "undefined" ? window.location.pathname : "/",
  );

  useEffect(() => {
    setMounted(true);
    // Keep the router in sync with pushState navigation (admin <-> site links).
    const sync = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  if (!mounted) return null;

  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isLoginRoute = pathname === "/admin/login" || pathname === "/admin/login/";

  return (
    <CMSProvider>
      <LanguageProvider>
        <OfferProvider>
          <AuthProvider>
            {isAdminRoute ? (
              isLoginRoute ? (
                <AdminLogin />
              ) : (
                <AdminDashboard />
              )
            ) : (
              <MainSite />
            )}
          </AuthProvider>
        </OfferProvider>
      </LanguageProvider>
    </CMSProvider>
  );
}
