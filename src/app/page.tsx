import { IntroCurtain } from "@/components/IntroCurtain/IntroCurtain";
import { Navbar } from "@/components/Navbar/Navbar";
import { CommandTerminal } from "@/components/CommandTerminal/CommandTerminal";
import { Hero } from "@/components/Hero/Hero";
import { ProofStrip } from "@/components/ProofStrip/ProofStrip";
import { Origin } from "@/components/Origin/Origin";
import { Projects } from "@/components/Projects/Projects";
import { Mindset } from "@/components/Mindset/Mindset";
import { Process } from "@/components/Process/Process";
import { Voice } from "@/components/Voice/Voice";
import { Vision } from "@/components/Vision/Vision";
import { Connect } from "@/components/Connect/Connect";
import { Footer } from "@/components/Footer/Footer";

export default function HomePage() {
  return (
    <>
      <IntroCurtain />
      <Navbar />
      <CommandTerminal />
      <main id="main-content">
        <Hero />
        <ProofStrip />
        <Origin />
        <Projects />
        <Mindset />
        <Process />
        <Voice />
        <Vision />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
