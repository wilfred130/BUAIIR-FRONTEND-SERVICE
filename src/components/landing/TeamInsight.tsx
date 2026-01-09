import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "@/config/env";

export function TeamInsights() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [teamInsights, setTeamInsights] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/team-insights`)
      .then((res) => res.json())
      .then((data) => setTeamInsights(data))
      .catch((err) =>
        console.log(`Error occured while fetching team insights ${err}`)
      );
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || teamInsights.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % teamInsights.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, teamInsights]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex(
      (prev) => (prev - 1 + teamInsights.length) % teamInsights.length
    );
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % teamInsights.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Team Insights
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Perspectives from our researchers
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the latest thinking and insights from our world-class
            research team.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Slider */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {teamInsights.map((insight, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <Card className="bg-background border-border/50 shadow-card hover:shadow-card-hover transition-shadow duration-300">
                    <CardContent className="p-8 md:p-12">
                      <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="relative flex-shrink-0">
                          <img
                            src={insight.image}
                            alt={insight.name}
                            className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover ring-4 ring-primary/20"
                          />
                          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <Quote className="w-5 h-5 text-primary-foreground" />
                          </div>
                        </div>
                        <div className="flex-1 text-center md:text-left">
                          <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full mb-4">
                            {insight.topic}
                          </span>
                          <blockquote className="text-lg md:text-xl text-foreground font-medium leading-relaxed mb-6">
                            "{insight.quote}"
                          </blockquote>
                          <div>
                            <p className="font-display font-bold text-foreground">
                              {insight.name}
                            </p>
                            <p className="text-muted-foreground text-sm">
                              {insight.role}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 bg-background border border-border rounded-full flex items-center justify-center shadow-md hover:bg-accent transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 bg-background border border-border rounded-full flex items-center justify-center shadow-md hover:bg-accent transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {teamInsights.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "bg-border hover:bg-muted-foreground"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/team" onClick={() => window.scrollTo(0, 0)}>
              Meet the Full Team
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
