"use client";

// "Try a look": tries other typefaces and page widths on the page in front of
// you, without changing the site. It is only ever shown while the site runs on
// your own computer. Visitors get the look in site.config.ts.
import { useEffect, useState } from "react";
import {
  face,
  faceList,
  inCapitals,
  lookVars,
  pageWidths,
  readyLooks,
  takesCapitals,
  type FaceId,
  type Job,
  type Kind,
  type Look,
} from "../../../look";
import { site } from "../../../site.config";

const KEY = "site-look";
const saved: Look = site.look;
const ready = readyLooks.flatMap((group) => group.looks);

const jobs: { id: Job; label: string }[] = [
  { id: "name", label: "The name" },
  { id: "headlines", label: "Headlines" },
  { id: "text", label: "Article text" },
  { id: "menus", label: "Menus, buttons" },
];
const kinds: { id: Kind; label: string }[] = [
  { id: "serif", label: "Serif" },
  { id: "sans", label: "Sans serif" },
  { id: "hand", label: "Handwriting" },
  { id: "typewriter", label: "Typewriter" },
];

type Fonts = Pick<Look, "name" | "headlines" | "text" | "menus"> & { capitals?: boolean };

const sameFonts = (a: Fonts, b: Fonts) =>
  a.name === b.name &&
  a.headlines === b.headlines &&
  a.text === b.text &&
  a.menus === b.menus &&
  Boolean(a.capitals) === Boolean(b.capitals);

/** Puts a look on the page in front of you, and remembers it for the next page. */
function wear(look: Look) {
  const page = document.documentElement;
  const vars = lookVars(look);
  for (const [setting, value] of Object.entries(vars)) page.style.setProperty(setting, value);
  page.dataset.width = look.width;
  try {
    localStorage.setItem(KEY, JSON.stringify({ look, vars }));
  } catch {
    // The look still applies to this page.
  }
}

/** The look remembered from last time, if there is one and it still makes sense. */
function remembered(): Look | null {
  try {
    const kept = JSON.parse(localStorage.getItem(KEY) ?? "{}").look;
    const known = (id: unknown): id is FaceId =>
      typeof id === "string" && faceList.some((f) => f.id === id);
    if (!kept || ![kept.name, kept.headlines, kept.text, kept.menus].every(known)) return null;
    return {
      name: kept.name,
      headlines: kept.headlines,
      text: kept.text,
      menus: kept.menus,
      capitals: kept.capitals === true,
      width: pageWidths.some((w) => w.id === kept.width) ? kept.width : saved.width,
    };
  } catch {
    return null;
  }
}

const outline =
  "cursor-pointer rounded-md border border-black bg-white px-2.5 py-1.5 font-medium transition-colors hover:bg-black hover:text-white";

export default function LookPanel() {
  const [open, setOpen] = useState(false);
  const [look, setLook] = useState<Look>(saved);
  const [copied, setCopied] = useState(false);

  // Pick up whatever was tried last time. Wearing it again also brings it up to
  // date if look.ts has changed since.
  useEffect(() => {
    const kept = remembered();
    if (kept) {
      setLook(kept);
      wear(kept);
    }
  }, []);

  const at = ready.findIndex((r) => sameFonts(r, look));

  // Keep the look in use in sight as the list is stepped through.
  useEffect(() => {
    if (open && at !== -1) {
      document.getElementById(`look-${ready[at].id}`)?.scrollIntoView({ block: "nearest" });
    }
  }, [open, at]);

  const choose = (next: Look) => {
    setLook(next);
    setCopied(false);
    wear(next);
  };

  const step = (by: 1 | -1) => {
    const from = at === -1 ? (by === 1 ? -1 : 0) : at;
    const next = ready[(from + by + ready.length) % ready.length];
    choose({
      name: next.name,
      headlines: next.headlines,
      text: next.text,
      menus: next.menus,
      capitals: next.capitals === true,
      width: look.width,
    });
  };

  const goBack = () => {
    choose(saved);
    try {
      localStorage.removeItem(KEY);
    } catch {
      // Nothing was kept in the first place.
    }
  };

  const copy = async () => {
    const settings = [
      "  look: {",
      `    name: "${look.name}",`,
      `    headlines: "${look.headlines}",`,
      `    text: "${look.text}",`,
      `    menus: "${look.menus}",`,
      `    capitals: ${inCapitals(look)},`,
      `    width: "${look.width}",`,
      "  } as Look,",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(settings);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const changed = !sameFonts(look, saved) || look.width !== saved.width;
  const title = at === -1 ? "Your own mix" : ready[at].title;

  return (
    <div
      className="fixed right-4 bottom-4 z-[60] flex max-w-[calc(100vw-2rem)] flex-col items-end text-sm text-black print:hidden"
      // Its own plain typeface, so the switcher does not change with the look it switches.
      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Try a look"
          className="mb-2 max-h-[calc(100vh-6.5rem)] w-[21rem] max-w-full overflow-y-auto rounded-md border border-black bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
        >
          <fieldset>
            <legend className="font-semibold">Typefaces</legend>
            <div className="mt-2 space-y-1.5">
              {jobs.map((job) => (
                <label
                  key={job.id}
                  className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-2"
                >
                  <span>{job.label}</span>
                  <select
                    value={look[job.id]}
                    onChange={(event) =>
                      choose({ ...look, [job.id]: event.target.value as FaceId })
                    }
                    className="w-full cursor-pointer rounded-md border border-input bg-white px-2 py-1.5"
                  >
                    {kinds.map((kind) => {
                      const fitting = faceList.filter(
                        (f) => f.kind === kind.id && f.jobs.includes(job.id),
                      );
                      return fitting.length === 0 ? null : (
                        <optgroup key={kind.id} label={kind.label}>
                          {fitting.map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.name}
                            </option>
                          ))}
                        </optgroup>
                      );
                    })}
                  </select>
                </label>
              ))}
              <label
                className={`flex items-center gap-2 pt-1 ${
                  takesCapitals(look.name) ? "cursor-pointer" : "text-muted-foreground"
                }`}
              >
                <input
                  type="checkbox"
                  className="accent-[var(--deep)]"
                  checked={inCapitals(look)}
                  disabled={!takesCapitals(look.name)}
                  onChange={(event) => choose({ ...look, capitals: event.target.checked })}
                />
                The name in capitals
              </label>
            </div>
          </fieldset>

          <fieldset className="mt-4">
            <legend className="font-semibold">Page width</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {pageWidths.map((width) => (
                <label
                  key={width.id}
                  className="cursor-pointer rounded-md border border-input px-3 py-1.5 text-center has-checked:border-black has-checked:bg-black has-checked:text-white"
                >
                  <input
                    type="radio"
                    name="look-width"
                    className="sr-only"
                    checked={look.width === width.id}
                    onChange={() => choose({ ...look, width: width.id })}
                  />
                  {width.name}
                </label>
              ))}
            </div>
          </fieldset>

          <p className="mt-4 text-xs leading-snug text-muted-foreground">
            Only you see this. To keep the look on screen, tell Claude its name, or copy its
            settings into <code>site.config.ts</code>.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <button type="button" onClick={copy} className={outline}>
              {copied ? "Copied" : "Copy the settings"}
            </button>
            {changed && (
              <button type="button" onClick={goBack} className="text-link cursor-pointer">
                Go back to what visitors see
              </button>
            )}
          </div>

          {readyLooks.map((group) => (
            <fieldset key={group.title} className="mt-5">
              <legend className="font-semibold">{group.title}</legend>
              <div className="mt-1.5 space-y-0.5">
                {group.looks.map((r) => {
                  const name = face(r.name);
                  const capitals = inCapitals({ name: r.name, capitals: r.capitals === true });
                  return (
                    <label
                      key={r.id}
                      id={`look-${r.id}`}
                      className="flex cursor-pointer items-start gap-2.5 rounded-md px-2 py-1.5 has-checked:bg-muted"
                    >
                      <input
                        type="radio"
                        name="look-ready"
                        className="mt-1.5 accent-[var(--deep)]"
                        checked={sameFonts(r, look)}
                        onChange={() =>
                          choose({
                            name: r.name,
                            headlines: r.headlines,
                            text: r.text,
                            menus: r.menus,
                            capitals: r.capitals === true,
                            width: look.width,
                          })
                        }
                      />
                      <span className="min-w-0">
                        <span
                          className="block text-xl leading-tight"
                          style={{
                            fontFamily: `var(${name.css})`,
                            fontWeight: name.weight,
                            textTransform: capitals ? "uppercase" : undefined,
                            letterSpacing: capitals ? "0.05em" : undefined,
                          }}
                        >
                          {r.title}
                        </span>
                        <span className="block text-xs leading-snug text-muted-foreground">
                          {r.note}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      )}

      <div className="flex max-w-full items-center gap-1.5 rounded-md border border-black bg-white p-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.14)]">
        <button type="button" onClick={() => step(-1)} className={outline}>
          Previous
        </button>
        <p className="w-28 px-1 text-center leading-tight max-sm:hidden" aria-live="polite">
          <span className="block truncate font-semibold">{title}</span>
          <span className="block text-xs text-muted-foreground">
            {at === -1 ? `${ready.length} looks to try` : `${at + 1} of ${ready.length}`}
          </span>
        </p>
        <button type="button" onClick={() => step(1)} className={outline}>
          Next
        </button>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="cursor-pointer rounded-md border border-black bg-black px-2.5 py-1.5 font-medium text-white transition-colors hover:border-deep hover:bg-deep"
        >
          {open ? "Close" : "Try a look"}
        </button>
      </div>
    </div>
  );
}
