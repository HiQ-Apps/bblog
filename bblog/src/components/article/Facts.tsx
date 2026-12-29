// The "Good to know" table: a short list of practical details.
import type { FactRow } from "@/lib/article";

export default function Facts({ title, rows }: { title?: string; rows: FactRow[] }) {
  const shown = rows.filter((row) => row.value);
  if (shown.length === 0) return null;

  return (
    <section className="quiet-box my-10 font-sans first:mt-0">
      {title && <p className="mb-2 text-sm font-semibold">{title}</p>}
      <dl className="text-[0.9375rem] leading-relaxed">
        {shown.map((row, i) => (
          <div
            key={`${row.label}-${i}`}
            className="grid gap-x-6 gap-y-0.5 py-1.5 sm:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="whitespace-pre-line">
              {row.href ? (
                <a href={row.href} target="_blank" rel="noopener" className="text-link">
                  {row.value}
                </a>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
