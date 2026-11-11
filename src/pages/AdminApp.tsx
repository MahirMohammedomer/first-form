import { AuthProvider } from "../context/AuthContext";
import { isAdminLoginPath } from "../lib/adminPath";
import { AdminDashboard } from "./AdminDashboard";
import { AdminLogin } from "./AdminLogin";

/**
 * Everything the dashboard needs, in one lazily-loaded module: auth, the panes
 * and the Supabase client. Visitors never download any of it.
 */
export default function AdminApp({ pathname }: { pathname: string }) {
  return (
    <AuthProvider>
      {isAdminLoginPath(pathname) ? <AdminLogin /> : <AdminDashboard />}
    </AuthProvider>
  );
}
