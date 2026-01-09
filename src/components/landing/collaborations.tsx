import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CollaborationSection() {
  return (
    <section className="py-16 lg:py-24 bg-accent/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Heading */}
          <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
            Interested in Collaborating?
          </h2>

          {/* Description */}
          <p className="text-lg text-muted-foreground mb-8">
            We're always looking for talented researchers and industry partners to join us in pushing the boundaries of technology.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg">
              Join Our Team
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="outline" size="lg">
              Partnership Inquiries
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
