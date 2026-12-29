"use client";

import { useEffect, useRef, useState } from "react";

type AdUnitProps = {
  slot: string; // AdSense slot ID
  client?: string; // defaults to your pub id
  format?: "auto" | "horizontal" | "vertical" | "rectangle";
  fullWidthResponsive?: boolean;
  className?: string;
  style?: React.CSSProperties; // reserve space to reduce CLS
};

// How long an ad gets to arrive before its empty space is closed up.
const WAIT_MS = 4000;

export default function AdUnit({
  slot,
  client = "ca-pub-3628542699195263",
  format = "auto",
  fullWidthResponsive = true,
  className,
  style,
}: AdUnitProps) {
  const pushedRef = useRef(false);
  const insRef = useRef<HTMLModElement>(null);
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    if (pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch (e) {
      console.warn("AdSense push error:", e);
    }
  }, []);

  // A slot that never gets an ad (none available, or the reader blocks them) would
  // otherwise sit on the page as a blank block. It is closed up after a few seconds,
  // and opened again if an ad does turn up late.
  useEffect(() => {
    const el = insRef.current;
    if (!el) return;
    const filled = () => el.dataset.adStatus === "filled";
    const timer = setTimeout(() => setEmpty(!filled()), WAIT_MS);
    const observer = new MutationObserver(() => {
      if (filled()) setEmpty(false);
    });
    observer.observe(el, { attributes: true, attributeFilter: ["data-ad-status"] });
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={className} hidden={empty}>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block", textAlign: "center", ...style }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}
