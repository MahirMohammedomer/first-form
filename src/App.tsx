import { Suspense, lazy } from "react";
import { CMSProvider } from "./context/CMSContext";
import { LanguageProvider } from "./context/LanguageContext";
import { OfferProvider } from "./context/OfferContext";
import { RouterProvider, useRouter } from "./lib/router";
import { isAdminPath } from "./lib/adminPath";
import { Site } from "./pages/site/Site";
// The dashboard (auth + panes + Supabase client) is only ever needed on the
// private path, so it lives in its own chunk and is never downloaded by visitors.
const AdminApp = lazy(() => import("./pages/AdminApp"));

function AdminRoutes({ pathname }: { pathname: string }) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <AdminApp pathname={pathname} />
    </Suspense>
  );
}

function Shell() {
  const { pathname, route } = useRouter();
  const adminRoute = isAdminPath(pathname);

  return (
    <CMSProvider>
      <LanguageProvider initialLang={route?.lang}>
        <OfferProvider>{adminRoute ? <AdminRoutes pathname={pathname} /> : <Site />}</OfferProvider>
      </LanguageProvider>
    </CMSProvider>
  );
}

export default function App({ initialPath }: { initialPath?: string } = {}) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Shell />
    </RouterProvider>
  );
}
