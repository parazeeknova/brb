import { createFileRoute } from "@tanstack/react-router";

import { LandingCompare } from "@/components/landing/landing-compare";
import {
  LandingFaqAndCta,
  LandingFooter,
} from "@/components/landing/landing-faq-footer";
import { LandingHero } from "@/components/landing/landing-hero";
import { LandingProcess } from "@/components/landing/landing-process";
import { LandingProof } from "@/components/landing/landing-proof";
import { LandingShowcase } from "@/components/landing/landing-showcase";
import { useLandingMotion } from "@/components/landing/use-landing-motion";
import { useNavigation } from "@/components/site-shell";
import { pageSeo, SITE_URL, structuredData } from "@/lib/seo";

const TITLE = "BRB — AI job search & career discovery";
const DESC =
  "Explore BRB, an open-source AI job search project. Discover employer career sites, learn how to assess roles, and preview experience-based job matching.";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => {
    const seo = pageSeo(TITLE, DESC);
    return {
      ...seo,
      links: [
        ...(seo.links ?? []),
        {
          crossOrigin: "anonymous",
          href: "https://fonts.gstatic.com",
          rel: "preconnect",
        },
        {
          as: "font",
          crossOrigin: "anonymous",
          href: "https://fonts.gstatic.com/s/matangi/v5/kmK9ZqE2FhDIeX2QlDpl0g.woff2",
          rel: "preload",
          type: "font/woff2",
        },
      ],
      scripts: [
        structuredData({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@id": `${SITE_URL}/#organization`,
              "@type": "Organization",
              logo: `${SITE_URL}/favicon.svg`,
              name: "BRB",
              sameAs: ["https://github.com/parazeeknova/brb"],
              url: SITE_URL,
            },
            {
              "@id": `${SITE_URL}/#website`,
              "@type": "WebSite",
              description: DESC,
              inLanguage: "en",
              name: "BRB",
              publisher: { "@id": `${SITE_URL}/#organization` },
              url: SITE_URL,
            },
            {
              "@id": `${SITE_URL}/#webpage`,
              "@type": "WebPage",
              description: DESC,
              isPartOf: { "@id": `${SITE_URL}/#website` },
              name: TITLE,
              url: SITE_URL,
            },
          ],
        }),
      ],
    };
  },
});

function Landing() {
  const { dusk } = useNavigation();
  useLandingMotion();
  return (
    <>
      <main className="ld-main" id="main">
        <LandingHero dusk={dusk} />
        <LandingCompare />
        <LandingShowcase />
        <LandingProcess />
        <LandingProof />
        <LandingFaqAndCta />
      </main>
      <LandingFooter />{" "}
    </>
  );
}
