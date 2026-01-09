import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export type HeroContentProps = {
  onDemo: () => void;
};

export function HeroContent({ onDemo }: HeroContentProps) {
  return (
    <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:max-w-lg lg:max-w-xl">
      {/* Headline */}
      <h1 className="text-3xl sm:text-4xl md:text-2xl lg:text-5xl  font-bold text-hero-foreground leading-[1.1] tracking-tight animate-fade-up [animation-delay:100ms] opacity-0">
        BUAIIR <br></br>
        <span className="text-primary">
          Shaping the Future of Cognitive Intelligence
        </span>
      </h1>

      {/* Description */}
      <p className="mt-4 sm:mt-6 md:mt-4 text-base md:text-sm sm:text-lg text-hero-muted leading-relaxed max-w-lg md:max-w-md lg:max-w-none animate-fade-up [animation-delay:200ms] opacity-0">
        From the laboratory to the field, we build AI solutions that empower
        industry. Experience next-generation crop diagnosis with our latest{" "}
        <span className="text-primary font-semibold">AgroSense</span>{" "}
        technology.
      </p>

      {/* CTA Buttons */}
      <div className="mt-6 sm:mt-10 md:mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-4 w-full sm:w-auto animate-fade-up [animation-delay:300ms] opacity-0">
        <Button
          variant="hero"
          size="lg"
          className="w-full sm:w-auto sm:h-14 sm:px-8 sm:text-base md:h-12 md:px-6 md:text-sm"
          onClick={onDemo}
        >
          Try AgroSense
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1" />
        </Button>
        {/* <Button
          variant="heroOutline"
          size="lg"
          className="w-full sm:w-auto sm:h-14 sm:px-8 sm:text-base md:h-12 md:px-6 md:text-sm"
        >
          <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
          Watch Demo
        </Button> */}
      </div>

      {/* Stats */}
      <div className="mt-8 sm:mt-12 md:mt-10 flex items-center justify-center md:justify-start gap-6 sm:gap-8 animate-fade-up [animation-delay:400ms] opacity-0">
        <div className="flex flex-col items-center lg:items-start">
          <span className="text-2xl md:text-2xl sm:text-3xl font-bold text-hero-foreground">
            100+
          </span>
          <span className="text-xs sm:text-sm text-hero-muted">
            Expert Instructors
          </span>
        </div>
        <div className="w-px h-10 sm:h-12 bg-hero-muted/30" />
        <div className="flex flex-col items-center lg:items-start">
          <span className="text-2xl md:text-2xl sm:text-3xl font-bold text-hero-foreground">
            20K+
          </span>
          <span className="text-xs sm:text-sm text-hero-muted">
            Happy Farmers
          </span>
        </div>
      </div>
    </div>
  );
}
