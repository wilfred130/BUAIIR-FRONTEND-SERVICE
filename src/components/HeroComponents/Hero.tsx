import { HeroContent } from "./HeroContent";
import { HeroImage } from "./HeroImage";

export function Hero() {
  const scrollToDemo = () => {
    const demoSection = document.getElementById("demo-video");
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[80vh] md:min-h-[100vh] lg:min-h-[110vh] bg-nav overflow-hidden px-4 pt-16 md:pt-16 md:pb-8 lg:pt-24">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-hero via-hero to-secondary/30" />

        <div className="absolute -top-20 sm:-top-40 -right-20 sm:-right-40 w-64 sm:w-[500px] h-64 sm:h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-10 sm:-left-20 w-40 sm:w-80 h-40 sm:h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="hidden sm:block absolute bottom-20 right-1/4 w-60 h-60 bg-primary/3 rounded-full blur-2xl" />

        {/* Grid pattern - subtle on all devices */}
        <div
          className="absolute inset-0 opacity-[0.02] sm:opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--hero-foreground)) 1px, transparent 1px), 
                              linear-gradient(90deg, hsl(var(--hero-foreground)) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="min-h-screen flex flex-col md:flex-row items-center gap-8 md:gap-10 lg:gap-12 py-10 md:py-16 lg:py-0">
          {/* Content - full width on mobile, half on desktop */}
          <div className="flex-1 flex items-center md:items-start justify-center md:justify-start w-full">
            <HeroContent onDemo={scrollToDemo} />
          </div>

          {/* Image Grid - shown on all devices */}
          <div className="flex-1 w-full md:w-auto lg:w-auto">
            <HeroImage />
          </div>
        </div>
      </div>
    </section>
  );
}
