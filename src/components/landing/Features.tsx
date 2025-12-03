import { 
  Layers, 
  Zap, 
  Globe, 
  Palette, 
  Code2, 
  BarChart3 
} from "lucide-react";

const features = [
  {
    icon: Layers,
    title: "Visual Builder",
    description: "Drag and drop your way to a stunning website. No coding required, just pure creativity.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for performance out of the box. Your sites load instantly, everywhere.",
  },
  {
    icon: Globe,
    title: "Global CDN",
    description: "Deploy worldwide in seconds. Your content is served from the edge, close to your users.",
  },
  {
    icon: Palette,
    title: "Design System",
    description: "Build consistent, beautiful interfaces with reusable components and style tokens.",
  },
  {
    icon: Code2,
    title: "Clean Code Export",
    description: "Export production-ready code. No vendor lock-in, just clean HTML, CSS, and JavaScript.",
  },
  {
    icon: BarChart3,
    title: "Built-in Analytics",
    description: "Understand your audience with real-time insights and conversion tracking.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground">
            Everything you need to{" "}
            <span className="text-gradient">build faster</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful tools that help you design, build, and launch professional websites
            without writing a single line of code.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 lg:p-8 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
