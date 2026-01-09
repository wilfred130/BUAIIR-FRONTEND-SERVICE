import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Mission() {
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
            Our Mission, Vision for{" "}
            <span className="text-primary">tomorrow</span>
          </h2>
          <p className="mt-4 text-lg text-background/70">
            Our mission is to advance AI through open, ethical research that
            creates a positive global impact in health, climate and food
            Security.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={"/publications"} onClick={() => window.scrollTo(0, 0)}>
              <Button
                variant="heroOutline"
                size="xl"
                className="border-background/20 text-background hover:bg-background/10"
              >
                Discover our publications
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-sm text-background/50">
            Become a part of our journey to shape the future with AI.
          </p>
        </div>
      </div>
    </section>
  );
}
