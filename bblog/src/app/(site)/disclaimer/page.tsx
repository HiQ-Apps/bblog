import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer and privacy",
  description:
    "Affiliate disclosure, disclaimer, and privacy policy for The Good Standard.",
  alternates: { canonical: "/disclaimer" },
};

const DisclaimerPage = () => {
  return (
    <div className="shell pt-10 md:pt-14">
      <h1 className="font-serif text-5xl tracking-tight md:text-6xl">
        Disclaimer
      </h1>
      <div className="prose-quiet mt-10 max-w-[62ch]">
      <p>
        <strong className="font-semibold">The Good Standard</strong> is a personal blog that shares tips,
        research, and opinions about living a more sustainable and healthy
        lifestyle. The content provided here is for general informational
        purposes only and should not be considered medical, financial, or
        professional advice. Any reliance you place on the information found on
        this site is strictly at your own risk. Always consult with a qualified
        healthcare provider before making any changes to your diet, lifestyle,
        or use of products—especially if you have medical conditions or known
        allergies. Everybody is different, what works for me may or may not work
        for you.
      </p>
      <p>
        Some blog posts may contain affiliate links. This means that if you
        click on a link and decide to ultimately make the purchase, the blog may
        receive a small commission. This is at no extra cost to you. We only
        recommend products that we believe are genuinely useful, but please do
        your own research before making any purchase. The Good Standard is not
        responsible for any losses, injuries, or damages from the use of the
        information or products mentioned on the site.
      </p>
      <h2 className="!mt-14 font-serif text-3xl">Privacy policy</h2>
      <p>
        At <strong className="font-semibold">The Good Standard</strong>, we respect your privacy.
      </p>
      <ul className="list-disc space-y-3 pl-6">
        <li>
          <strong className="font-semibold">Data Collection:</strong> This website may automatically
          collect non-personal information such as cookies, IP addresses, and
          browsing behavior to improve site performance and user experience.
        </li>
        <li>
          <strong className="font-semibold">Third Party Services:</strong> This website may use Google
          Analytics, Pinterest, and other affiliate networks such as Amazon
          Associates that collect cookies to track traffic and referral
          activity. These third parties may use cookies to serve ads or measure
          performance.
        </li>
        <li>
          <strong className="font-semibold">Optional Cookies:</strong> You can choose to disable cookies
          at any time through your browser settings.
        </li>
        <li>
          <strong className="font-semibold">Children’s Privacy:</strong> This website is not intended for
          children under 13, and we do not knowingly collect information from
          children.
        </li>
        <li>
          We do <strong className="font-semibold">NOT</strong> sell, trade, or share your personal data
          with outside parties.
        </li>
      </ul>
      <p>
        If you have any questions about this disclaimer or privacy policy, you
        can reach us at{" "}
        <a
          className="text-link"
          href="mailto:contact@thegoodstandard.org"
        >
          contact@thegoodstandard.org
        </a>
        .
      </p>
      </div>
    </div>
  );
};

export default DisclaimerPage;
