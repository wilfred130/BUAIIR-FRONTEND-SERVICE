import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Announcement Banner */}
        <div className="flex justify-center mb-8 animate-fade-up">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border shadow-sm hover:shadow-md transition-all group"
          >
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-semibold rounded-full">
              New
            </span>
            <span className="text-sm text-foreground/80">
              AI-powered site builder is here
            </span>
            <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight tracking-tight animate-fade-up">
            Build stunning websites{" "}
            <span className="text-gradient">without code</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up delay-100">
            Create, manage, and optimize personalized web experiences that drive
            real results — faster than ever with our visual development platform.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-200">
            <Button variant="hero" size="xl">
              Start building free
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="heroOutline" size="xl">
              <Play className="w-5 h-5" />
              Watch demo
            </Button>
          </div>

          {/* Trust indicator */}
          <p className="mt-8 text-sm text-muted-foreground animate-fade-up delay-300">
            Trusted by 200,000+ designers, developers & creators
          </p>
        </div>

        {/* Hero Image */}
        <div className="mt-16 lg:mt-20 animate-fade-up delay-400">
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="bg-card rounded-2xl border border-border shadow-xl overflow-hidden">
              <div className="bg-muted/50 px-4 py-3 border-b border-border flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                  <div className="w-3 h-3 rounded-full bg-green-400/60" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 bg-background rounded-md text-xs text-muted-foreground">
                    webcraft.design/editor
                  </div>
                </div>
              </div>
              <div className="aspect-[16/9] bg-gradient-to-br from-primary/5 via-background to-primary/10 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4 p-8 w-full max-w-3xl">
                  <div className="col-span-2 space-y-4">
                    <div className="h-12 bg-primary/10 rounded-lg animate-pulse" />
                    <div className="h-8 bg-muted rounded-lg w-3/4" />
                    <div className="h-8 bg-muted rounded-lg w-1/2" />
                    <div className="flex gap-2 mt-4">
                      <div className="h-10 w-24 bg-primary rounded-lg" />
                      <div className="h-10 w-24 bg-muted rounded-lg" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-32 bg-muted rounded-xl" />
                    <div className="h-24 bg-primary/10 rounded-xl" />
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
