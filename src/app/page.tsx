import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Problem } from "@/components/Problem";
import { Stakeholders } from "@/components/Stakeholders";
import { Waitlist } from "@/components/Waitlist";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Stakeholders />
        <HowItWorks />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
