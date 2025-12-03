import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Webcraft has completely transformed how our team builds websites. What used to take weeks now takes days.",
    author: "Sarah Chen",
    role: "Head of Design",
    company: "Vercel",
    rating: 5,
  },
  {
    quote: "The visual editor is incredibly intuitive. I can iterate on designs in real-time with my clients watching.",
    author: "Marcus Johnson",
    role: "Founder",
    company: "Studio Nine",
    rating: 5,
  },
  {
    quote: "Finally, a tool that gives designers full creative control without sacrificing code quality.",
    author: "Emily Rodriguez",
    role: "Creative Director",
    company: "Figma",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground">
            Loved by creators{" "}
            <span className="text-gradient">worldwide</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            See what designers, developers, and teams are saying about Webcraft.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 lg:p-8 bg-card rounded-2xl border border-border hover:shadow-lg transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-foreground text-lg leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
                  <span className="text-primary font-semibold text-sm">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
