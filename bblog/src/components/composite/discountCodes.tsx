"use client";

import { useState } from "react";
import { CopyIcon, CheckIcon } from "@radix-ui/react-icons";

type DiscountCode = {
  _key: string;
  code: string;
  description?: string;
};

export default function DiscountCodes({ codes }: { codes: DiscountCode[] }) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (code: string, key: string) => {
    if (!navigator?.clipboard) {
      console.error("Clipboard API not available");
      return;
    }

    try {
      await navigator.clipboard.writeText(code);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <section className="mt-8 font-sans" aria-labelledby="discount-codes-heading">
      <h2 id="discount-codes-heading" className="text-sm font-semibold">
        Discount codes
      </h2>
      <ul className="mt-3 flex flex-wrap gap-3">
        {codes.map((code) => (
          <li
            key={code._key}
            className="flex items-center gap-3 rounded-md border border-dashed border-black py-2 pl-4 pr-2"
          >
            <div>
              <p className="font-semibold tracking-wide">{code.code}</p>
              {code.description && (
                <p className="text-sm text-muted-foreground">
                  {code.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleCopy(code.code, code._key)}
              className="flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm hover:bg-muted"
              aria-label={`Copy discount code ${code.code}`}
            >
              {copiedKey === code._key ? (
                <>
                  <CheckIcon className="h-4 w-4" /> Copied
                </>
              ) : (
                <>
                  <CopyIcon className="h-4 w-4" /> Copy
                </>
              )}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
