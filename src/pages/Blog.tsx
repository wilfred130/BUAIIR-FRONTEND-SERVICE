import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    slug: "modern-web-development-2024",
    title: "The Complete Guide to Modern Web Development in 2024",
    excerpt: "Everything you need to know about building performant, accessible, and beautiful web applications using the latest tools and frameworks.",
    author: "Sarah Johnson",
    date: "December 2, 2024",
    readTime: "12 min read",
    category: "Development",
    featured: true,
  },
  {
    slug: "designing-for-accessibility",
    title: "Designing for Accessibility: A Practical Approach",
    excerpt: "Learn how to create inclusive digital experiences that work for everyone, regardless of ability or device.",
    author: "Michael Chen",
    date: "November 28, 2024",
    readTime: "8 min read",
    category: "Design",
    featured: true,
  },
  {
    slug: "css-grid-basics-to-advanced",
    title: "Understanding CSS Grid: From Basics to Advanced Layouts",
    excerpt: "A comprehensive deep-dive into CSS Grid, covering everything from basic concepts to complex responsive layouts.",
    author: "Emily Rodriguez",
    date: "November 25, 2024",
    readTime: "15 min read",
    category: "CSS",
    featured: false,
  },
  {
    slug: "react-server-components",
    title: "React Server Components: What You Need to Know",
    excerpt: "An exploration of React Server Components and how they change the way we think about building React applications.",
    author: "David Kim",
    date: "November 20, 2024",
    readTime: "10 min read",
    category: "React",
    featured: false,
  },
  {
    slug: "building-scalable-design-systems",
    title: "Building Scalable Design Systems",
    excerpt: "Best practices for creating and maintaining design systems that scale with your organization.",
    author: "Lisa Thompson",
    date: "November 15, 2024",
    readTime: "9 min read",
    category: "Design",
    featured: false,
  },
  {
    slug: "performance-optimization-techniques",
    title: "Performance Optimization Techniques for Modern Websites",
    excerpt: "Practical strategies to improve your website's loading speed and overall performance.",
    author: "James Wilson",
    date: "November 10, 2024",
    readTime: "11 min read",
    category: "Performance",
    featured: false,
  },
  {
    slug: "introduction-to-typescript",
    title: "Introduction to TypeScript for JavaScript Developers",
    excerpt: "A beginner-friendly guide to getting started with TypeScript and understanding its benefits.",
    author: "Anna Martinez",
    date: "November 5, 2024",
    readTime: "7 min read",
    category: "TypeScript",
    featured: false,
  },
  {
    slug: "future-of-no-code-low-code",
    title: "The Future of No-Code and Low-Code Platforms",
    excerpt: "Exploring how no-code and low-code tools are changing the landscape of software development.",
    author: "Robert Brown",
    date: "October 30, 2024",
    readTime: "6 min read",
    category: "Industry",
    featured: false,
  },
];

const categories = ["All", "Development", "Design", "CSS", "React", "TypeScript", "Performance", "Industry"];

const Blog = () => {
  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Hero Section */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <Badge variant="secondary" className="mb-4">Blog</Badge>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Insights & Ideas
              </h1>
              <p className="text-xl text-muted-foreground">
                Explore articles, tutorials, and insights from our team on web development, design, and technology.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  size="sm"
                  className="whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        <section className="py-16 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold mb-8">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post, index) => (
                <Link key={index} to={`/blog/${post.slug}`}>
                  <Card className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer overflow-hidden h-full">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5"></div>
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3">{post.category}</Badge>
                      <h3 className="font-display text-xl lg:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {post.date}
                          </span>
                        </div>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* All Posts */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold mb-8">All Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post, index) => (
                <Link key={index} to={`/blog/${post.slug}`}>
                  <Card className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer h-full">
                    <div className="aspect-video bg-gradient-to-br from-muted to-muted/50"></div>
                    <CardContent className="p-5">
                      <Badge variant="outline" className="mb-2">{post.category}</Badge>
                      <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{post.author}</span>
                        <span>{post.readTime}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load more articles
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
