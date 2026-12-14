import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import Problem from "@/components/sections/Problem";
import Features from "@/components/sections/Features";
import DeepDive from "@/components/sections/DeepDive";
import UseCases from "@/components/sections/UseCases";
import Workflow from "@/components/sections/Workflow";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";
import { DemoProvider } from "@/components/site/Demo";

export default function Home() {
  return (
    <DemoProvider>
      <div id="top" className="overflow-x-clip bg-paper">
        <Header />
        <main>
          <Hero />
          <Trust />
          <Problem />
          <Features />
          <DeepDive />
          <UseCases />
          <Workflow />
          <Pricing />
          <Testimonials />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </DemoProvider>
  );
}
