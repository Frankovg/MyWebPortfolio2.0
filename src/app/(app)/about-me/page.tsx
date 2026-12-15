import { Metadata } from "next";

import H4 from "@/components/primitives/h4";
import Section from "@/components/section";

import AboutMeBanner from "./components/about-me-banner";
import { ABOUT_ME, ABOUT_ME_BANNER } from "./constants/constants";

export const dynamic = "force-static";
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "About Me",
  description: "Full-stack developer with a background in Industrial Design. From Argentina to Australia to Spain, blending creativity with code to build meaningful digital experiences.",
  alternates: {
    canonical: "https://franamoroso.com/about-me",
  },
  openGraph: {
    title: "Franco Gabriel Amoroso",
    description: "Hi! This is my Web-Portfolio, I hope you like it!",
    url: "https://franamoroso.com/about-me",
    type: "website",
    images: [
      {
        url: ABOUT_ME_BANNER,
        width: 1200,
        height: 630,
        alt: "Franco Gabriel Amoroso - Full-Stack Developer & Designer",
      },
    ],
  },
}

export default function AboutMe() {
  return (
    <Section id="about-me">
      <AboutMeBanner />
      <H4>About me</H4>
      <div className="max-w-am flex flex-col gap-4 text-base lg:text-xl font-light leading-7 lg:leading-8">
        <p>{ABOUT_ME["paragraph1"]}</p>
        <p>{ABOUT_ME["paragraph2"]}</p>
      </div>
    </Section>
  );
}
