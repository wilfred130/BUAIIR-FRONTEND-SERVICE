import { Button } from "@/components/ui/button";
import { ArrowRight, Link, Play } from "lucide-react";

export type HeroContentProps = {
  onDemo: () => void;
};

export function HeroContent({ onDemo }: HeroContentProps) {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground leading-tight tracking-tight animate-fade-up">
        Building the future of Congnitive{" "}
        <span className="text-gradient"> Intelligence</span>
      </h1>

      <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up delay-100">
        From the lab to the field, we build AI solutions that make a difference.
        Checkout our latest Agrosense and experience intelligent crop
        protection.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-200">
        <Button variant="hero" size="xl" onClick={onDemo}>
          Try AgroSense
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
