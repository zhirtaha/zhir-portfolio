import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { MotionDemo } from "@/components/sections/motion-demo";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Process />
        <Stack />
        <Projects />
        <Experience />
        <MotionDemo />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
