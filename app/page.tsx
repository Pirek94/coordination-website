import type { Metadata } from "next";
import BrandHero from "@/components/BrandHero/BrandHero";
import SystemOfWork from "@/components/SystemOfWork/SystemOfWork";
import Pricing from "@/components/Pricing/Pricing";
import ContactMail from "@/components/ContactMail/ContactMail";
import Principles from "@/components/Principles/Principles";
import Footer from "@/components/Footer/Footer";
import SocialMedia from "@/components/SocialMedia/SocialMedia";
import SiteNav from "@/components/SiteNav/SiteNav";
import LatestPost from "@/components/LatestPost/LatestPost";
import FirmFinder from "@/components/FirmFinder/FirmFinder";
import HelpFinder from "@/components/HelpFinder/HelpFinder";
import ProcessTimeline from "@/components/ProcessTimeline/ProcessTimeline";
import ReadinessPaths from "@/components/ReadinessPaths/ReadinessPaths";
import HomeFaq from "@/components/HomeFaq/HomeFaq";
import { baseOpenGraph, siteDescription, siteTitle } from "@/lib/site";
import { jsonLdHtml, siteGraph } from "@/lib/structured-data";

// Title and description are the root layout's defaults.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, title: siteTitle, description: siteDescription, url: "/" },
};

// Static: rendering this page per request cost ~35 ms of CPU against the free
// Workers plan's 10 ms. Its changing parts, the newest post and the first FAQ
// answers, are fetched by the browser in one request to /api/home
// (lib/home-feed.ts, used by LatestPost and HomeFaq).
export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <BrandHero />
        <SystemOfWork />
        <FirmFinder />
        <HelpFinder />
        <Principles />
        <ProcessTimeline />
        <SocialMedia />
        <Pricing />
        <ReadinessPaths />
        <ContactMail />
        <LatestPost />
        <HomeFaq />
      </main>
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(siteGraph)} />
    </>
  );
}
