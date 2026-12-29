// A rating out of 5 as stars. 3.2 fills three stars and a fifth of the next.

const STAR =
  "M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.6z";

function Star({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`size-[1.15em] max-w-none ${className}`}>
      <path d={STAR} fill="currentColor" />
    </svg>
  );
}

type Props = {
  rating: number;
  /** "light" is for stars sitting on the green. */
  tone?: "leaf" | "light";
  className?: string;
};

export default function Stars({ rating, tone = "leaf", className = "" }: Props) {
  const shown = Number(rating.toFixed(1));
  const filled = tone === "light" ? "text-white" : "text-leaf";
  const empty = tone === "light" ? "text-white/30" : "text-[#d6d6d6]";

  return (
    <p className={`flex items-center gap-2.5 font-sans text-[0.9375rem] ${className}`}>
      <span role="img" aria-label={`Rated ${shown} out of 5`} className="flex gap-0.5 text-[1.125rem]">
        {[0, 1, 2, 3, 4].map((i) => {
          const part = Math.max(0, Math.min(1, shown - i));
          return (
            <span key={i} className="relative block size-[1.15em]">
              <Star className={`absolute inset-0 ${empty}`} />
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${part * 100}%` }}>
                <Star className={filled} />
              </span>
            </span>
          );
        })}
      </span>
      <span aria-hidden>{shown} out of 5</span>
    </p>
  );
}
