import Link from "next/link";

const Disclosure = () => {
  return (
    <p className="border-y border-border py-4 font-sans text-sm leading-relaxed text-muted-foreground">
      This post contains affiliate links. If you click and purchase, I may earn
      a small commission at no extra cost to you.{" "}
      <Link href="/disclaimer" className="text-link text-foreground">
        Read the full disclosure
      </Link>
    </p>
  );
};

export default Disclosure;
