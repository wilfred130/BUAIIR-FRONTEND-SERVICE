import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, ExternalLink } from "lucide-react";

const publications = [
  {
    title: "Advancing Neural Network Architectures for Real-Time Processing",
    authors: "Dr. Sarah Chen, Dr. Michael Roberts, Dr. Emily Zhang",
    journal: "Nature Machine Intelligence",
    year: "2024",
    type: "Journal Article",
    abstract: "This paper presents a novel approach to neural network design that enables real-time processing of complex data streams while maintaining high accuracy.",
    doi: "10.1038/s42256-024-0001",
  },
  {
    title: "Sustainable Computing: A Framework for Green AI Development",
    authors: "Dr. James Wilson, Dr. Anna Martinez",
    journal: "IEEE Transactions on Sustainable Computing",
    year: "2024",
    type: "Journal Article",
    abstract: "We propose a comprehensive framework for developing environmentally sustainable AI systems, reducing carbon footprint by up to 60%.",
    doi: "10.1109/TSUSC.2024.0002",
  },
  {
    title: "Human-AI Collaboration in Creative Industries",
    authors: "Dr. Lisa Thompson, Dr. David Park",
    journal: "Proceedings of CHI 2024",
    year: "2024",
    type: "Conference Paper",
    abstract: "An exploration of how AI tools can augment human creativity in design, music, and visual arts without replacing human intuition.",
    doi: "10.1145/3613904.3642001",
  },
  {
    title: "Privacy-Preserving Machine Learning: A Practical Guide",
    authors: "Dr. Robert Kim, Dr. Jennifer Lee",
    journal: "Journal of Privacy and Confidentiality",
    year: "2023",
    type: "Journal Article",
    abstract: "A comprehensive guide to implementing federated learning and differential privacy in production ML systems.",
    doi: "10.29012/jpc.2023.0003",
  },
  {
    title: "The Future of Edge Computing in IoT Applications",
    authors: "Dr. Thomas Anderson, Dr. Maria Garcia",
    journal: "ACM Computing Surveys",
    year: "2023",
    type: "Review Article",
    abstract: "A systematic review of edge computing paradigms and their applications in Internet of Things ecosystems.",
    doi: "10.1145/3580000.0004",
  },
  {
    title: "Quantum-Classical Hybrid Algorithms for Optimization",
    authors: "Dr. Kevin Brown, Dr. Sophie Williams",
    journal: "Physical Review Applied",
    year: "2023",
    type: "Journal Article",
    abstract: "Novel hybrid algorithms that leverage quantum computing advantages for solving complex optimization problems.",
    doi: "10.1103/PhysRevApplied.2023.0005",
  },
];

const Publications = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">Publications</Badge>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Our Research Publications
              </h1>
              <p className="text-xl text-muted-foreground">
                Explore our peer-reviewed publications, conference papers, and technical reports advancing the field of technology and innovation.
              </p>
            </div>
          </div>
        </section>

        {/* Publications List */}
        <section className="py-16 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6">
              {publications.map((pub, index) => (
                <Card key={index} className="hover:shadow-card-hover transition-all duration-300">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge variant="outline">{pub.type}</Badge>
                      <Badge variant="secondary">{pub.year}</Badge>
                    </div>
                    <CardTitle className="text-xl lg:text-2xl font-display hover:text-primary transition-colors cursor-pointer">
                      {pub.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{pub.authors}</p>
                    <p className="text-sm font-medium text-primary">{pub.journal}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{pub.abstract}</p>
                    <div className="flex flex-wrap gap-3">
                      <Button variant="outline" size="sm">
                        <FileText className="w-4 h-4 mr-2" />
                        View PDF
                      </Button>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        DOI: {pub.doi}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Publications;
