import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import { Button } from "../components/ui";

type TableName = "site_content" | "projects" | "packages" | "faqs";

interface ContentRow {
  key: string;
  lang: string;
  value: string;
  group_label: string;
  field_type: string;
  sort_order: number;
}

interface ProjectRow {
  id: string;
  title: string;
  visible: boolean;
  sort_order: number;
}

interface PackageRow {
  id: string;
  name_en: string;
  name_am: string;
  price_etb: number | null;
  visible: boolean;
  sort_order: number;
}

interface FAQRow {
  id: string;
  question_en: string;
  question_am: string;
  visible: boolean;
  sort_order: number;
}

export function AdminDashboard() {
  const { user, loading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<TableName>("site_content");
  const [content, setContent] = useState<ContentRow[]>([]);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [packages, setPackages] = useState<PackageRow[]>([]);
  const [faqs, setFaqs] = useState<FAQRow[]>([]);
  const [dbLoading, setDbLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      window.location.href = "/admin/login";
    }
  }, [loading, user]);

  if (loading || !user) return null;

  async function loadAll() {
    setDbLoading(true);
    try {
      const [cRes, pRes, pkRes, fRes] = await Promise.all([
        supabase.from("site_content").select("*").order("key"),
        supabase.from("projects").select("*").order("sort_order"),
        supabase.from("packages").select("*").order("sort_order"),
        supabase.from("faqs").select("*").order("sort_order"),
      ]);
      setContent(cRes.data || []);
      setProjects(pRes.data || []);
      setPackages(pkRes.data || []);
      setFaqs(fRes.data || []);
    } finally {
      setDbLoading(false);
    }
  }

  async function toggleVisible(id: string, table: TableName, current: boolean) {
    const { error } = await supabase
      .from(table)
      .update({ visible: !current })
      .eq("id", id);
    if (error) {
      setStatus({ ok: false, msg: error.message });
    } else {
      setStatus({ ok: true, msg: "Updated" });
      loadAll();
    }
  }

  async function updateContent(key: string, lang: string, value: string) {
    const { error } = await supabase
      .from("site_content")
      .update({ value })
      .match({ key, lang });
    if (error) {
      setStatus({ ok: false, msg: error.message });
    } else {
      setStatus({ ok: true, msg: "Content updated" });
      loadAll();
    }
  }

  const tabs: { id: TableName; label: string }[] = [
    { id: "site_content", label: "Site Content" },
    { id: "projects", label: "Projects" },
    { id: "packages", label: "Packages" },
    { id: "faqs", label: "FAQs" },
  ];

  return (
    <div className="min-h-screen bg-ink-50/50">
      <nav className="border-b border-ink-900/10 bg-white sticky top-0 z-20">
        <div className="container-x px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-accent-500 text-white">
              <span className="text-[18px]">F</span>
            </div>
            <span className="text-[16px] font-semibold text-ink-950">Firstform Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-sm text-ink-500">
              Signed in as {user?.email}
            </span>
            <Button variant="ghost" size="sm" onClick={() => signOut()}>
              Sign out
            </Button>
          </div>
        </div>
      </nav>

      <div className="container-x py-10">
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "primary" : "secondary"}
              size="sm"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {status && (
          <p className={`mb-4 text-sm rounded-lg p-3 ${
            status.ok ? "bg-green-50 text-green-700 border border-green-100" : "bg-red-50 text-red-700 border border-red-100"
          }`}>
            {status.msg}
          </p>
        )}

        {activeTab === "site_content" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink-900/20">
                  <th className="pb-3 text-sm font-semibold text-ink-500">Key</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Lang</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Group</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Value</th>
                </tr>
              </thead>
              <tbody>
                {content.map((row) => (
                  <tr key={`${row.key}|${row.lang}`} className="border-b border-ink-900/10 hover:bg-white/50">
                    <td className="py-3 text-sm text-ink-700 font-mono">{row.key}</td>
                    <td className="py-3 text-sm text-ink-700">{row.lang}</td>
                    <td className="py-3 text-sm text-ink-500">{row.group_label}</td>
                    <td className="py-3 text-sm text-ink-700">
                      <input
                        type="text"
                        key={`${row.key}|${row.lang}|${row.value}`}
                        defaultValue={row.value}
                        onBlur={(e) => {
                          if (e.target.value !== row.value) {
                            updateContent(row.key, row.lang, e.target.value);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                        }}
                        className="w-full text-sm bg-white border border-ink-200 rounded-xl px-3 py-2 focus:border-ink-950 focus:ring-1 focus:ring-ink-950"
                        disabled={dbLoading}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink-900/20">
                  <th className="pb-3 text-sm font-semibold text-ink-500">ID</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Title</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Visible</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Sort</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((row) => (
                  <tr key={row.id} className="border-b border-ink-900/10 hover:bg-white/50">
                    <td className="py-3 text-sm text-ink-700 font-mono">{row.id}</td>
                    <td className="py-3 text-sm text-ink-700">{row.title}</td>
                    <td className="py-3 text-sm">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={row.visible}
                          onChange={() => toggleVisible(row.id, "projects", row.visible)}
                          disabled={dbLoading}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 rounded-full bg-ink-200 peer-checked:bg-ink-950 after:absolute after:left-[2px] after:top-[2px] after:w-3 after:h-3 after:rounded-full after:bg-white after:transition-all after:peer-checked:translate-x-4"></div>
                      </label>
                    </td>
                    <td className="py-3 text-sm text-ink-500">{row.sort_order}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "packages" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink-900/20">
                  <th className="pb-3 text-sm font-semibold text-ink-500">ID / Slug</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Name (EN)</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Name (AM)</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Price (ETB)</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Visible</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((row) => (
                  <tr key={row.id} className="border-b border-ink-900/10 hover:bg-white/50">
                    <td className="py-3 text-sm text-ink-700 font-mono">{row.id}</td>
                    <td className="py-3 text-sm text-ink-700">{row.name_en}</td>
                    <td className="py-3 text-sm text-ink-700">{row.name_am}</td>
                    <td className="py-3 text-sm text-ink-700">{row.price_etb ?? "—"}</td>
                    <td className="py-3 text-sm">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={row.visible}
                          onChange={() => toggleVisible(row.id, "packages", row.visible)}
                          disabled={dbLoading}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 rounded-full bg-ink-200 peer-checked:bg-ink-950 after:absolute after:left-[2px] after:top-[2px] after:w-3 after:h-3 after:rounded-full after:bg-white after:transition-all after:peer-checked:translate-x-4"></div>
                      </label>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "faqs" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ink-900/20">
                  <th className="pb-3 text-sm font-semibold text-ink-500">ID</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Question (EN)</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Question (AM)</th>
                  <th className="pb-3 text-sm font-semibold text-ink-500">Visible</th>
                </tr>
              </thead>
              <tbody>
                {faqs.map((row) => (
                  <tr key={row.id} className="border-b border-ink-900/10 hover:bg-white/50">
                    <td className="py-3 text-sm text-ink-700 font-mono">{row.id}</td>
                    <td className="py-3 text-sm text-ink-700">{row.question_en}</td>
                    <td className="py-3 text-sm text-ink-700">{row.question_am}</td>
                    <td className="py-3 text-sm">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={row.visible}
                          onChange={() => toggleVisible(row.id, "faqs", row.visible)}
                          disabled={dbLoading}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 rounded-full bg-ink-200 peer-checked:bg-ink-950 after:absolute after:left-[2px] after:top-[2px] after:w-3 after:h-3 after:rounded-full after:bg-white after:transition-all after:peer-checked:translate-x-4"></div>
                      </label>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
