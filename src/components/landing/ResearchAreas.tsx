import { Zap, Brain, Shield, ArrowRight } from "lucide-react";
import ResearchCard from "@/components/Refactored/researchCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { iconMap } from "@/data/ResearchData";
import { API_BASE_URL } from "@/config/env";

export function ResearchAreas() {
  const [researchAreas, setResearchAreas] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/research-areas`)
      .then((res) => res.json())
      .then((data) => setResearchAreas(data.slice(0, 3)))
      .catch((err) => console.log("Error fetching publications ", err));
  }, []);

  return (
    <section
      id="features"
      className="py-20 lg:py-32 bg-foreground text-background relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-background">
            Explore the pillars of our{" "}
            <span className="text-gradient">research focus</span>
          </h2>
          <p className="mt-4 text-lg text-background/70">
            We leverage latest and Innovative tools and methods to shape the
            future of health, pathology, defense, and food security.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {researchAreas.map((area, index) => (
            <ResearchCard
              key={index}
              title={area.title}
              description={area.description}
              icon={iconMap[area.iconName]}
              papers={area.papers}
              researchers={area.researchers}
              topics={area.topics}
            />
          ))}
        </div>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-200">
          <Link to="/research" onClick={() => window.scrollTo(0, 0)}>
            <Button variant="hero" size="xl">
              Explore more
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
