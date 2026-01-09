import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { highlights, iconMap } from "@/data/ResearchData";
import PageHero from "@/components/Refactored/pageHero";
import HighlightIcon from "@/components/Refactored/highlightIcon";
import ResearchCard from "@/components/Refactored/researchCard";
import CollaborationSection from "@/components/landing/collaborations";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/config/env";

const ResearchAreas = () => {
  const [researchAreas, setResearchAreas] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/research-areas`)
      .then((res) => res.json())
      .then((data) => setResearchAreas(data))
      .catch((err) => console.log("Error fetching publications ", err));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Hero Section */}
        <PageHero
          badge="Research"
          title="Our Research Areas"
          description="Explore the cutting-edge research driving innovation at
                BUAIIR. Our teams are tackling some of technology's most
                challenging problems."
        />

        {/* Stats */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-8">
              {highlights.map((item, index) => (
                <HighlightIcon
                  key={item.label}
                  label={item.label}
                  icon={item.icon}
                  stat={item.stat}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Research Areas Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {researchAreas.map((area, index) => (
                <ResearchCard
                  key={area.title}
                  title={area.title}
                  description={area.description}
                  icon={iconMap[area.iconName]}
                  papers={area.papers}
                  researchers={area.researchers}
                  topics={area.topics}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <CollaborationSection />
      </main>
      <Footer />
    </div>
  );
};

export default ResearchAreas;
