import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 lg:py-32 bg-foreground text-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight">
            Ready to build something{" "}
            <span className="text-primary">amazing?</span>
          </h2>
          <p className="mt-4 text-lg text-background/70">
            Join over 200,000 designers and developers building the future of the web.
            Start creating for free today.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              variant="hero" 
              size="xl"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Get started free
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button 
              variant="heroOutline" 
              size="xl"
              className="border-background/20 text-background hover:bg-background/10"
            >
              Talk to sales
            </Button>
          </div>

          <p className="mt-6 text-sm text-background/50">
            No credit card required · Free forever plan · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
