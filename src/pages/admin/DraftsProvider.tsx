import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useCMS } from "../../context/CMSContext";
import {
  deleteDraft,
  fetchDrafts,
  findDraft,
  publishAllDrafts,
  saveDraft,
  type Draft,
  type DraftEntity,
} from "../../lib/drafts";

interface DraftsValue {
  drafts: Draft[];
  loading: boolean;
  error: string | null;
  count: number;
  publishing: boolean;
  reload: () => Promise<void>;
  /** Stage a payload. The live site keeps the old value until "publish". */
  stage: (entity: DraftEntity, key: string, payload: unknown) => Promise<void>;
  discard: (entity: DraftEntity, key: string) => Promise<void>;
  discardAll: () => Promise<void>;
  publish: () => Promise<number>;
  draftFor: <T>(entity: DraftEntity, key: string) => T | null;
}

const DraftsContext = createContext<DraftsValue | null>(null);

export function DraftsProvider({ children }: { children: ReactNode }) {
  const { refresh } = useCMS();
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const reload = useCallback(async () => {
    try {
      const rows = await fetchDrafts();
      if (alive.current) {
        setDrafts(rows);
        setError(null);
      }
    } catch (err) {
      if (alive.current) setError(err instanceof Error ? err.message : "Could not read the drafts");
    } finally {
      if (alive.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const stage = useCallback(async (entity: DraftEntity, key: string, payload: unknown) => {
    const row = await saveDraft(entity, key, payload);
    setDrafts((current) => [row, ...current.filter((draft) => draft.id !== row.id)]);
    setError(null);
  }, []);

  const discard = useCallback(async (entity: DraftEntity, key: string) => {
    const id = `${entity}:${key}`;
    await deleteDraft(id);
    setDrafts((current) => current.filter((draft) => draft.id !== id));
  }, []);

  const discardAll = useCallback(async () => {
    const rows = drafts;
    setDrafts([]);
    for (const row of rows) await deleteDraft(row.id);
  }, [drafts]);

  const publish = useCallback(async () => {
    const rows = drafts;
    setPublishing(true);
    setError(null);
    try {
      const published = await publishAllDrafts(rows);
      setDrafts([]);
      await refresh();
      return published;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not publish");
      await reload();
      throw err;
    } finally {
      setPublishing(false);
    }
  }, [drafts, refresh, reload]);

  const draftFor = useCallback(
    <T,>(entity: DraftEntity, key: string) => findDraft<T>(drafts, entity, key),
    [drafts],
  );

  const value = useMemo<DraftsValue>(
    () => ({ drafts, loading, error, count: drafts.length, publishing, reload, stage, discard, discardAll, publish, draftFor }),
    [drafts, loading, error, publishing, reload, stage, discard, discardAll, publish, draftFor],
  );

  return <DraftsContext.Provider value={value}>{children}</DraftsContext.Provider>;
}

export function useDrafts(): DraftsValue {
  const value = useContext(DraftsContext);
  if (!value) throw new Error("useDrafts must be used inside <DraftsProvider>");
  return value;
}
