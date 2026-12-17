// components/composite/postsByTagsBrowser.tsx
"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { TagsWrapper } from "@/components/composite/tagsWrapper";
import useDebounce from "@/hooks/useDebounce";
import type { PostCard } from "@/types/Post";
import { UpdateIcon, TrashIcon } from "@radix-ui/react-icons";
import { isAbortError } from "@/lib/utils";
import PostTile from "@/components/site/postTile";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Mode = "or" | "and";

type Props = {
  availableTags: string[];
  pageSize?: number;
  debounceMs?: number;
};

type SavedSelection = {
  id: string;
  name: string;
  tags: string[];
  mode: Mode;
  createdAt: number;
};

const STORAGE_KEY = "blog.savedTagSelections";
const LAST_KEY = "blog.lastSelectionId";

function formatList(items: string[]) {
  if (items.length <= 2) return items.join(items.length === 2 ? " and " : "");
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}
const makeId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export default function PostsByTagsBrowser({
  availableTags,
  pageSize = 24,
  debounceMs = 300,
}: Props) {
  const [selected, setSelected] = useState<string[]>([]);
  const [mode, setMode] = useState<Mode>("or");
  const [items, setItems] = useState<PostCard[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  // saved selections
  const [saves, setSaves] = useState<SavedSelection[]>([]);
  const [selectedSaveId, setSelectedSaveId] = useState<string>("");

  // dialogs
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [manageDialogOpen, setManageDialogOpen] = useState(false);
  const [saveName, setSaveName] = useState("");

  const abortRef = useRef<AbortController | null>(null);

  // The *active* filters that produced current items
  const activeSelRef = useRef<string[]>([]);
  const activeModeRef = useRef<Mode>("or");

  // Debounced controls
  const selectedJSON = useMemo(
    () => JSON.stringify([...selected].sort()),
    [selected],
  );
  const debouncedSelectedJSON = useDebounce(selectedJSON, debounceMs);
  const debouncedMode = useDebounce(mode, debounceMs);

  // ---- localStorage helpers ----
  function loadSaves(): SavedSelection[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? (JSON.parse(raw) as SavedSelection[]) : [];
      const norm = arr.map((s) => ({
        ...s,
        tags: s.tags.filter((t) => availableTags.includes(t)),
      }));
      return norm;
    } catch {
      return [];
    }
  }

  function persistSaves(next: SavedSelection[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function openSaveDialog() {
    if (selected.length === 0) return;
    const defaultName = `${mode.toUpperCase()}: ${selected.join(", ")}`;
    setSaveName(defaultName);
    setSaveDialogOpen(true);
  }

  function doSaveSelection(nameFromDialog: string) {
    if (selected.length === 0) return;

    const key = (m: Mode, tags: string[]) =>
      `${m}|${[...tags].sort().join(",")}`;
    const currentKey = key(mode, selected);
    const existing = saves.find((s) => key(s.mode, s.tags) === currentKey);

    let next: SavedSelection[];
    let chosenId: string;

    if (existing) {
      const updated = {
        ...existing,
        name: nameFromDialog,
        createdAt: Date.now(),
      };
      next = saves.map((s) => (s.id === existing.id ? updated : s));
      chosenId = existing.id;
    } else {
      const newSave: SavedSelection = {
        id: makeId(),
        name: nameFromDialog,
        tags: [...selected],
        mode,
        createdAt: Date.now(),
      };
      next = [newSave, ...saves].slice(0, 25);
      chosenId = newSave.id;
    }

    setSaves(next);
    persistSaves(next);
    localStorage.setItem(LAST_KEY, chosenId);
    setSelectedSaveId(chosenId);
    setSaveDialogOpen(false);
  }

  function deleteSavedSelection(id: string) {
    const next = saves.filter((s) => s.id !== id);
    setSaves(next);
    persistSaves(next);

    const last = localStorage.getItem(LAST_KEY);
    if (last === id) {
      if (next.length > 0) {
        localStorage.setItem(LAST_KEY, next[0].id);
        setSelectedSaveId(next[0].id);
      } else {
        localStorage.removeItem(LAST_KEY);
        setSelectedSaveId("");
      }
    }
    if (selectedSaveId === id) setSelectedSaveId("");
  }

  function applySavedSelection(id: string) {
    const found = saves.find((s) => s.id === id);
    if (!found) return;
    const filtered = found.tags.filter((t) => availableTags.includes(t));
    setMode(found.mode);
    setSelected(filtered);
    setSelectedSaveId(found.id);
    localStorage.setItem(LAST_KEY, found.id);
  }

  // Load saved selections on mount
  useEffect(() => {
    const loaded = loadSaves();
    setSaves(loaded);
    const last = localStorage.getItem(LAST_KEY);
    if (last) {
      const match = loaded.find((s) => s.id === last);
      if (match) {
        setMode(match.mode);
        setSelected(match.tags.filter((t) => availableTags.includes(t)));
        setSelectedSaveId(match.id);
      }
    }
  }, [availableTags.join("|")]);

  // ---- fetching ----
  async function fetchPageWith(
    sel: string[],
    m: Mode,
    nextOffset: number,
    reset = false,
  ) {
    if (!sel.length) {
      abortRef.current?.abort();
      activeSelRef.current = [];
      activeModeRef.current = m;
      setItems([]);
      setHasMore(false);
      setOffset(0);
      setError(null);
      return;
    }

    activeSelRef.current = sel;
    activeModeRef.current = m;

    setLoading(true);
    setError(null);

    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    const params = new URLSearchParams();
    for (const t of sel) params.append("tags", t);
    params.set("mode", m);
    params.set("offset", String(nextOffset));
    params.set("limit", String(pageSize));

    try {
      const res = await fetch(`/api/posts/tags?${params.toString()}`, {
        signal: ac.signal,
      });
      if (!res.ok) throw new Error(await res.text());
      const data: PostCard[] = await res.json();

      setItems((prev) => (reset ? data : [...prev, ...data]));
      setOffset(nextOffset + data.length);
      setHasMore(data.length === pageSize);
    } catch (err: unknown) {
      if (isAbortError(err) || ac.signal.aborted) return;
      setError(
        err instanceof Error && err.message ? err.message : "Failed to load",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const sel: string[] = JSON.parse(debouncedSelectedJSON || "[]");
    if (sel.length === 0) {
      abortRef.current?.abort();
      activeSelRef.current = [];
      activeModeRef.current = debouncedMode as Mode;
      setItems([]);
      setOffset(0);
      setHasMore(false);
      setError(null);
      return;
    }
    setItems([]);
    setOffset(0);
    setHasMore(true);
    fetchPageWith(sel, debouncedMode as Mode, 0, true);
  }, [debouncedSelectedJSON, debouncedMode, pageSize]);

  function loadMore() {
    const sel = activeSelRef.current;
    const m = activeModeRef.current;
    if (!loading && hasMore && sel.length) {
      fetchPageWith(sel, m, offset, false);
    }
  }

  function clearAllSelected() {
    abortRef.current?.abort();
    setSelected([]);
    activeSelRef.current = [];
    activeModeRef.current = mode;
    setItems([]);
    setOffset(0);
    setHasMore(false);
    setError(null);
  }

  const headingTags = activeSelRef.current;
  const headingMode = activeModeRef.current;

  const quietButton =
    "cursor-pointer rounded-md border border-input bg-white px-3.5 py-1.5 text-sm text-black shadow-none transition-colors hover:border-black hover:bg-white disabled:cursor-not-allowed disabled:opacity-40";
  const solidButton =
    "cursor-pointer rounded-md border border-black bg-black px-3.5 py-1.5 text-sm text-white shadow-none transition-opacity hover:bg-black hover:opacity-80";

  return (
    <div className="space-y-8">
      {/* Topic picker */}
      <TagsWrapper
        tags={availableTags}
        selected={selected}
        onChange={setSelected}
      />

      {/* Controls */}
      <div className="flex flex-col gap-4 border-y border-border py-4 text-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Match mode */}
        <div
          className="flex items-center gap-2"
          role="group"
          aria-label="How topics are matched"
        >
          <span className="mr-1 text-muted-foreground">Show articles with</span>
          <Button
            type="button"
            aria-pressed={mode === "or"}
            className={mode === "or" ? solidButton : quietButton}
            onClick={() => setMode("or")}
            title="Shows articles that match at least one selected topic"
          >
            any topic
          </Button>
          <Button
            type="button"
            aria-pressed={mode === "and"}
            className={mode === "and" ? solidButton : quietButton}
            onClick={() => setMode("and")}
            title="Shows articles that include every selected topic"
          >
            every topic
          </Button>
        </div>

        {/* Saved selections and actions */}
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={selectedSaveId || undefined}
            onValueChange={(val) => applySavedSelection(val)}
            disabled={saves.length === 0}
          >
            <SelectTrigger
              className="w-full sm:w-52"
              aria-label="Saved selections"
            >
              <SelectValue
                placeholder={
                  saves.length === 0
                    ? "No saved selections"
                    : "Saved selections"
                }
              />
            </SelectTrigger>
            {saves.length > 0 && (
              <SelectContent>
                {saves.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            )}
          </Select>

          <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
            <DialogTrigger asChild>
              <Button
                type="button"
                onClick={openSaveDialog}
                disabled={selected.length === 0}
                className={quietButton}
                title="Save the current topics and match mode"
              >
                Save selection
              </Button>
            </DialogTrigger>

            <DialogContent className="bg-white">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl font-normal">
                  Save this selection
                </DialogTitle>
                <DialogDescription>
                  Name your current topics and match mode to reuse later.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-2 py-2">
                <Label htmlFor="saveName">Name</Label>
                <Input
                  id="saveName"
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  placeholder="e.g. Skincare routine"
                />
              </div>

              <DialogFooter>
                <Button
                  className={quietButton}
                  onClick={() => setSaveDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className={solidButton}
                  onClick={() =>
                    doSaveSelection(
                      (saveName ?? "").trim() ||
                        `${mode.toUpperCase()}: ${selected.join(", ")}`,
                    )
                  }
                >
                  Save selection
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={manageDialogOpen} onOpenChange={setManageDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className={quietButton}
                title="Apply or remove saved selections"
                disabled={saves.length === 0}
              >
                Manage saved
              </Button>
            </DialogTrigger>

            <DialogContent className="bg-white sm:max-w-[520px]">
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl font-normal">
                  Saved selections
                </DialogTitle>
                <DialogDescription>
                  Apply or remove saved selections. Removing one deletes it from
                  this browser.
                </DialogDescription>
              </DialogHeader>

              <div className="mb-4 max-h-[50vh] divide-y divide-border overflow-y-auto">
                {saves.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No saved selections.
                  </p>
                ) : (
                  saves.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-medium">{s.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {s.mode === "and" ? "Every topic" : "Any topic"}:{" "}
                          {s.tags.join(", ")}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Button
                          size="sm"
                          className={solidButton}
                          onClick={() => applySavedSelection(s.id)}
                        >
                          Apply
                        </Button>
                        <Button
                          size="sm"
                          className={quietButton}
                          onClick={() => deleteSavedSelection(s.id)}
                        >
                          <TrashIcon className="mr-1 h-4 w-4" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <DialogFooter>
                <Button
                  className={quietButton}
                  onClick={() => setManageDialogOpen(false)}
                >
                  Close
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            type="button"
            className={quietButton}
            onClick={clearAllSelected}
            disabled={selected.length === 0}
            title="Clear all selected topics"
          >
            Clear topics
          </Button>
        </div>
      </div>

      {/* Results heading */}
      {headingTags.length > 0 && (
        <h2 className="font-serif text-2xl leading-snug">
          {items.length} article{items.length === 1 ? "" : "s"} on{" "}
          {headingMode === "and" ? "all" : "any"} of {formatList(headingTags)}
        </h2>
      )}

      {headingTags.length === 0 && !loading && (
        <p className="text-muted-foreground">
          No topics selected yet. Choose one above to see its articles.
        </p>
      )}

      {error && (
        <p role="alert">
          The articles could not be loaded ({error}). Check your connection and
          select the topic again.
        </p>
      )}

      {/* Results */}
      <ul className="grid w-full gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p._id} className="min-w-0">
            <PostTile
              href={`/blog/${p.id}`}
              title={p.title}
              imageUrl={p.thumbnailUrl}
              date={p.date}
              excerpt={p.intro}
            />
          </li>
        ))}
      </ul>

      {/* Pagination */}
      {headingTags.length > 0 && (
        <div className="flex justify-center py-4 text-sm text-muted-foreground">
          {hasMore ? (
            <Button
              onClick={loadMore}
              disabled={loading}
              className={quietButton}
            >
              {loading ? (
                <UpdateIcon className="animate-spin" />
              ) : (
                "Show more articles"
              )}
            </Button>
          ) : loading ? (
            <UpdateIcon className="animate-spin" />
          ) : (
            items.length > 0 && <span>That’s every matching article.</span>
          )}
        </div>
      )}
    </div>
  );
}
