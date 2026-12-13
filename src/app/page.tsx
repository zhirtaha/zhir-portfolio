import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";
import { site } from "@/lib/data";

// Structured data so search engines understand who this site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zhir Taha",
  url: site.url,
  image: `${site.url}/images/zhira-head.png`,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  worksFor: { "@type": "Organization", name: "Ruyat Tech" },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ["Flutter", "Dart", "SwiftUI", "Firebase", "Mobile app development", "iOS", "Android"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped is safe to inline
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main>
        <Hero />
        <Process />
        <Stack />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
