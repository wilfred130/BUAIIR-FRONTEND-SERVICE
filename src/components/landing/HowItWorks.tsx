import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    title: "Design visually",
    description: "Start with a blank canvas or choose from hundreds of templates. Use our intuitive drag-and-drop editor to bring your vision to life.",
  },
  {
    number: "02",
    title: "Add interactions",
    description: "Create stunning animations and micro-interactions without code. Build scroll effects, hover states, and complex transitions.",
  },
  {
    number: "03",
    title: "Launch globally",
    description: "Publish your site to our fast, secure hosting with one click. Your site is automatically optimized and deployed worldwide.",
  },
];

export function HowItWorks() {
  return (
    <section id="platform" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
              How it works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight">
              From idea to launch in{" "}
              <span className="text-gradient">three steps</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our streamlined workflow helps you move from concept to production
              faster than ever before.
            </p>

            <div className="mt-10 space-y-8">
              {steps.map((step, index) => (
                <div key={step.number} className="flex gap-5">
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-display font-bold text-sm">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button variant="hero" size="lg">
                Start building
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-3xl" />
            <div className="relative bg-card rounded-2xl border border-border shadow-xl overflow-hidden">
              <div className="p-6 lg:p-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10" />
                    <div className="flex-1">
                      <div className="h-4 bg-muted rounded w-24" />
                    </div>
                  </div>
                  <div className="h-40 bg-gradient-to-br from-primary/10 via-muted to-primary/5 rounded-xl flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-3 p-4">
                      <div className="h-16 bg-card rounded-lg shadow-sm" />
                      <div className="h-16 bg-primary/20 rounded-lg" />
                      <div className="h-16 bg-primary/10 rounded-lg" />
                      <div className="h-16 bg-card rounded-lg shadow-sm" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 flex-1 bg-muted rounded-lg" />
                    <div className="h-8 w-20 bg-primary rounded-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
