"use client";

type TagsWrapperProps = {
  tags: string[];
  selected: string[]; // <- controlled selection
  onChange: (next: string[]) => void; // <- report new selection
};

export const TagsWrapper = ({ tags, selected, onChange }: TagsWrapperProps) => {
  const toggle = (tag: string) => {
    const isOn = selected.includes(tag);
    const next = isOn ? selected.filter((t) => t !== tag) : [...selected, tag];
    onChange(next);
  };

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Topics">
      {tags
        .filter((tag) => tag?.trim())
        .map((tag) => {
          const isOn = selected.includes(tag);
          return (
            <li key={tag}>
              <button
                type="button"
                aria-pressed={isOn}
                onClick={() => toggle(tag)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                  isOn
                    ? "border-black bg-black text-white"
                    : "border-input bg-white text-black hover:border-black"
                }`}
              >
                {tag}
              </button>
            </li>
          );
        })}
    </ul>
  );
};
