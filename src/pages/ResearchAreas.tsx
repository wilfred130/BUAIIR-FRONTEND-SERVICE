import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Shield, 
  Zap, 
  Globe, 
  Cpu, 
  Users, 
  ArrowRight,
  Lightbulb,
  Target,
  TrendingUp
} from "lucide-react";

const researchAreas = [
  {
    icon: Brain,
    title: "Artificial Intelligence & Machine Learning",
    description: "Advancing the frontiers of AI through novel architectures, efficient training methods, and responsible AI development.",
    topics: ["Deep Learning", "Natural Language Processing", "Computer Vision", "Reinforcement Learning"],
    papers: 45,
    researchers: 12,
  },
  {
    icon: Shield,
    title: "Cybersecurity & Privacy",
    description: "Developing robust security solutions and privacy-preserving technologies for the digital age.",
    topics: ["Cryptography", "Secure Systems", "Privacy Engineering", "Threat Detection"],
    papers: 32,
    researchers: 8,
  },
  {
    icon: Zap,
    title: "High-Performance Computing",
    description: "Pushing the boundaries of computational efficiency through hardware-software co-design and optimization.",
    topics: ["Parallel Computing", "GPU Optimization", "Distributed Systems", "Algorithm Design"],
    papers: 28,
    researchers: 10,
  },
  {
    icon: Globe,
    title: "Web Technologies & Standards",
    description: "Shaping the future of the web through research into new protocols, accessibility, and user experience.",
    topics: ["Web Performance", "Accessibility", "Progressive Web Apps", "Web Standards"],
    papers: 38,
    researchers: 15,
  },
  {
    icon: Cpu,
    title: "Edge Computing & IoT",
    description: "Enabling intelligent edge devices and seamless IoT ecosystems through innovative computing paradigms.",
    topics: ["Edge AI", "Sensor Networks", "Real-time Processing", "Energy Efficiency"],
    papers: 24,
    researchers: 7,
  },
  {
    icon: Users,
    title: "Human-Computer Interaction",
    description: "Creating more intuitive and inclusive digital experiences through user-centered research and design.",
    topics: ["UX Research", "Accessibility", "Voice Interfaces", "AR/VR Interaction"],
    papers: 35,
    researchers: 11,
  },
];

const highlights = [
  {
    icon: Lightbulb,
    stat: "200+",
    label: "Research Papers Published",
  },
  {
    icon: Target,
    stat: "6",
    label: "Core Research Areas",
  },
  {
    icon: TrendingUp,
    stat: "63",
    label: "Active Researchers",
  },
];

const ResearchAreas = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">Research</Badge>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Our Research Areas
              </h1>
              <p className="text-xl text-muted-foreground">
                Explore the cutting-edge research driving innovation at Webcraft. Our teams are tackling some of technology's most challenging problems.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-8">
              {highlights.map((item, index) => (
                <div key={index} className="text-center">
                  <item.icon className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <div className="font-display text-3xl lg:text-4xl font-bold">{item.stat}</div>
                  <div className="text-sm opacity-80">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Research Areas Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {researchAreas.map((area, index) => (
                <Card key={index} className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer h-full">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <area.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="font-display text-xl group-hover:text-primary transition-colors">
                      {area.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{area.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {area.topics.map((topic, topicIndex) => (
                        <Badge key={topicIndex} variant="outline" className="text-xs">
                          {topic}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
                      <span>{area.papers} papers</span>
                      <span>{area.researchers} researchers</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
                Interested in Collaborating?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We're always looking for talented researchers and industry partners to join us in pushing the boundaries of technology.
              </p>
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
      </main>
      <Footer />
    </div>
  );
};

export default ResearchAreas;
