// The Amazon product box in the Body editor: paste an address, press Fetch, and the
// name, photo and price are filled in from Amazon.
import type { ObjectInputProps } from "sanity";
import { set, unset } from "sanity";
import { TextInput, Button, Stack, Card, Text } from "@sanity/ui";
import { useState } from "react";
import { site } from "../site.config";

export function AmazonInput(props: ObjectInputProps) {
  const { value, onChange, renderDefault } = props;
  const [raw, setRaw] = useState<string>(value?.asin || "");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function fetchItem() {
    setErr(null);
    setLoading(true);
    try {
      const asin = extractAsin(raw);

      // The studio is part of the site, so the site's own lookup is asked first.
      // On a computer without the Amazon keys that fails, and the live site is asked instead.
      const path = `/api/amazon-search?asin=${encodeURIComponent(asin)}`;
      let res = await fetch(path).catch(() => null);
      if (!res?.ok && !site.url.startsWith(location.origin)) {
        res = await fetch(`${site.url}${path}`);
      }
      if (!res) throw new Error("Fetch failed");

      const data = await res.json();

      if (!res.ok) throw new Error(data?.error || "Fetch failed");

      // Add _key for Sanity
      onChange(
        set({
          _type: "amazonProduct",
          _key: value?._key || `amazon-${asin}-${Date.now()}`,
          asin: data.asin,
          product: data.product,
        })
      );
      /* eslint-disable @typescript-eslint/no-explicit-any */
    } catch (e: any) {
      setErr(e.message ?? "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Stack space={3}>
      {/* Your custom controls */}
      <TextInput
        value={raw}
        onChange={(e) => setRaw(e.currentTarget.value)}
        placeholder="Paste ASIN or Amazon product URL"
      />
      <div style={{ display: "flex", gap: 8 }}>
        <Button
          text={loading ? "Fetching..." : "Fetch"}
          disabled={loading || !raw}
          onClick={fetchItem}
        />
        <Button
          tone="caution"
          text="Clear"
          onClick={() => onChange(unset())}
          disabled={loading}
        />
      </div>
      {err && (
        <Card tone="critical" padding={3} radius={2}>
          <Text>{err}</Text>
        </Card>
      )}
      {value?.product?.title && (
        <Card tone="positive" padding={3} radius={2}>
          <Text size={1}>
            Loaded: <strong>{value.product.title}</strong>
          </Text>
        </Card>
      )}
      {/* Optional: also render default fields UI below your controls */}
      {renderDefault(props)}
    </Stack>
  );
}

function extractAsin(input: string): string {
  const rxs = [
    /\/dp\/([A-Z0-9]{10})/i,
    /\/gp\/product\/([A-Z0-9]{10})/i,
    /^[A-Z0-9]{10}$/i,
  ];
  for (const rx of rxs) {
    const m = input.match(rx);
    if (m) return (m[1] || m[0]).toUpperCase();
  }
  return input.trim().toUpperCase();
}
