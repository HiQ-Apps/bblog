// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[55vh] flex-col justify-center py-20">
      <h1 className="font-serif text-5xl tracking-tight md:text-6xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-[48ch] text-lg text-muted-foreground">
        This page doesn’t exist or has moved. The articles are all still here.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6 text-[0.9375rem]">
        <Link
          href="/blog"
          className="rounded-md bg-black px-5 py-2.5 text-white transition-opacity hover:opacity-80"
        >
          Browse articles
        </Link>
        <Link href="/" className="text-link">
          Go to the home page
        </Link>
      </div>
    </div>
  );
}
