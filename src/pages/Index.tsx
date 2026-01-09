import { Navbar } from "@/components/landing/Navbar";
// import { Hero } from "@/components/landing/Hero";
import { Hero } from "@/components/HeroComponents";
import { Partners } from "@/components/landing/Partners";
import { ResearchAreas } from "@/components/landing/ResearchAreas";
import { Projects } from "@/components/landing/Projects";
import { Mission } from "@/components/landing/Mission";
import { Footer } from "@/components/landing/Footer";
import CollaborationSection from "@/components/landing/collaborations";
import { TeamInsights } from "@/components/landing/TeamInsight";
import { AgroSense } from "@/components/landing/AgroSense";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <AgroSense />
        {/* <Mission /> */}
        <ResearchAreas />
        <Projects />
        {/* <TeamInsights /> */}
        <Partners />
        {/* <CollaborationSection /> */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
