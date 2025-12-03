import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

const newsItems = [
  {
    title: "Webcraft Secures $50M Series B Funding to Accelerate AI Development",
    date: "December 1, 2024",
    category: "Company News",
    excerpt: "The funding round was led by Sequoia Capital and will be used to expand our research team and accelerate product development.",
    featured: true,
  },
  {
    title: "New Partnership Announced with MIT's Computer Science Department",
    date: "November 28, 2024",
    category: "Partnerships",
    excerpt: "This collaboration will focus on advancing fundamental AI research and training the next generation of computer scientists.",
    featured: true,
  },
  {
    title: "Webcraft Named in Forbes' Most Innovative Companies 2024",
    date: "November 20, 2024",
    category: "Awards",
    excerpt: "We're honored to be recognized alongside industry leaders for our contributions to web development technology.",
    featured: false,
  },
  {
    title: "Annual Developer Conference Dates Announced",
    date: "November 15, 2024",
    category: "Events",
    excerpt: "Join us March 15-17, 2025 in San Francisco for three days of workshops, keynotes, and networking opportunities.",
    featured: false,
  },
  {
    title: "Open Source Initiative: Launching Our Component Library",
    date: "November 10, 2024",
    category: "Product",
    excerpt: "We're excited to release our comprehensive UI component library to the open-source community.",
    featured: false,
  },
  {
    title: "Research Team Publishes Breakthrough Paper on Edge Computing",
    date: "November 5, 2024",
    category: "Research",
    excerpt: "Our latest research demonstrates a 40% improvement in edge computing efficiency for IoT applications.",
    featured: false,
  },
  {
    title: "Webcraft Opens New Office in London",
    date: "October 30, 2024",
    category: "Company News",
    excerpt: "Expanding our European presence to better serve our growing customer base across the UK and EU.",
    featured: false,
  },
  {
    title: "Q3 2024 Product Updates: What's New",
    date: "October 15, 2024",
    category: "Product",
    excerpt: "A comprehensive overview of all the new features and improvements released in the third quarter.",
    featured: false,
  },
];

const News = () => {
  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = newsItems.filter(item => !item.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">News & Updates</Badge>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Latest News
              </h1>
              <p className="text-xl text-muted-foreground">
                Stay up to date with the latest announcements, product updates, and company news from Webcraft.
              </p>
            </div>
          </div>
        </section>

        {/* Featured News */}
        <section className="py-16 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold mb-8">Featured Stories</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredNews.map((item, index) => (
                <Card key={index} className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="default">{item.category}</Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </span>
                    </div>
                    <CardTitle className="text-xl lg:text-2xl font-display group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{item.excerpt}</p>
                    <Button variant="ghost" className="p-0 h-auto font-semibold group-hover:text-primary">
                      Read more <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* All News */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold mb-8">All News</h2>
            <div className="grid gap-4">
              {regularNews.map((item, index) => (
                <Card key={index} className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{item.category}</Badge>
                          <span className="text-sm text-muted-foreground">{item.date}</span>
                        </div>
                        <h3 className="font-display text-lg font-semibold group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mt-1">{item.excerpt}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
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

export default News;
