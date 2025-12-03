import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, ArrowLeft, Share2, Bookmark } from "lucide-react";

const blogPosts: Record<string, {
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorBio: string;
  date: string;
  readTime: string;
  category: string;
}> = {
  "modern-web-development-2024": {
    title: "The Complete Guide to Modern Web Development in 2024",
    excerpt: "Everything you need to know about building performant, accessible, and beautiful web applications using the latest tools and frameworks.",
    content: `
      <p>The landscape of web development continues to evolve at a rapid pace. In 2024, we're seeing significant shifts in how developers approach building web applications, with a strong emphasis on performance, accessibility, and developer experience.</p>
      
      <h2>The Rise of Server Components</h2>
      <p>React Server Components have fundamentally changed how we think about rendering. By moving more logic to the server, we can reduce bundle sizes and improve initial page load times significantly. This paradigm shift requires developers to rethink their component architecture, but the benefits are substantial.</p>
      
      <h2>TypeScript Everywhere</h2>
      <p>TypeScript has become the de facto standard for modern web development. Its type safety features catch bugs at compile time, improve code maintainability, and provide excellent IDE support. If you're not using TypeScript in 2024, you're missing out on significant productivity gains.</p>
      
      <h2>The Importance of Web Vitals</h2>
      <p>Core Web Vitals have become crucial ranking factors for search engines. Metrics like Largest Contentful Paint (LCP), First Input Delay (FID), and Cumulative Layout Shift (CLS) directly impact user experience and SEO. Modern frameworks and tools are increasingly optimized around these metrics.</p>
      
      <h2>CSS Evolution</h2>
      <p>CSS has evolved tremendously with features like container queries, cascade layers, and the :has() selector. These additions make it possible to create more sophisticated layouts and interactions without JavaScript, leading to better performance and maintainability.</p>
      
      <h2>Conclusion</h2>
      <p>Staying current with web development trends requires continuous learning. Focus on fundamentals, embrace new paradigms thoughtfully, and always prioritize user experience. The tools will change, but good engineering principles remain constant.</p>
    `,
    author: "Sarah Johnson",
    authorBio: "Senior Frontend Engineer with 10+ years of experience building web applications at scale.",
    date: "December 2, 2024",
    readTime: "12 min read",
    category: "Development",
  },
  "designing-for-accessibility": {
    title: "Designing for Accessibility: A Practical Approach",
    excerpt: "Learn how to create inclusive digital experiences that work for everyone, regardless of ability or device.",
    content: `
      <p>Accessibility isn't just about compliance—it's about creating experiences that work for everyone. When we design with accessibility in mind, we often create better experiences for all users.</p>
      
      <h2>Understanding WCAG Guidelines</h2>
      <p>The Web Content Accessibility Guidelines (WCAG) provide a framework for creating accessible content. Understanding the four principles—Perceivable, Operable, Understandable, and Robust—helps guide design decisions.</p>
      
      <h2>Color and Contrast</h2>
      <p>Ensuring sufficient color contrast is one of the most impactful accessibility improvements you can make. WCAG requires a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text.</p>
      
      <h2>Keyboard Navigation</h2>
      <p>Many users navigate websites using only a keyboard. Ensure all interactive elements are focusable and that focus states are clearly visible. Implement logical tab order and avoid keyboard traps.</p>
      
      <h2>Screen Reader Compatibility</h2>
      <p>Use semantic HTML elements, provide alternative text for images, and use ARIA attributes appropriately. Test your site with actual screen readers to understand the user experience.</p>
      
      <h2>Conclusion</h2>
      <p>Accessibility is an ongoing process, not a one-time fix. Build it into your design and development workflow from the start, and you'll create better products for everyone.</p>
    `,
    author: "Michael Chen",
    authorBio: "UX Designer and Accessibility Advocate specializing in inclusive design practices.",
    date: "November 28, 2024",
    readTime: "8 min read",
    category: "Design",
  },
  "css-grid-basics-to-advanced": {
    title: "Understanding CSS Grid: From Basics to Advanced Layouts",
    excerpt: "A comprehensive deep-dive into CSS Grid, covering everything from basic concepts to complex responsive layouts.",
    content: `
      <p>CSS Grid has revolutionized web layout, making it possible to create complex, responsive designs with clean, maintainable code. Let's explore everything you need to know.</p>
      
      <h2>Grid Fundamentals</h2>
      <p>At its core, CSS Grid is a two-dimensional layout system. Unlike Flexbox, which is primarily one-dimensional, Grid allows you to control both rows and columns simultaneously.</p>
      
      <h2>Defining Grid Containers</h2>
      <p>Start by setting display: grid on a container element. Then define your columns and rows using grid-template-columns and grid-template-rows. The fr unit is particularly powerful for creating flexible layouts.</p>
      
      <h2>Grid Areas and Naming</h2>
      <p>Named grid areas make your code more readable and maintainable. Use grid-template-areas to create a visual representation of your layout directly in your CSS.</p>
      
      <h2>Responsive Grid Patterns</h2>
      <p>Combine Grid with media queries, or use auto-fit and auto-fill with minmax() for inherently responsive layouts that adapt without explicit breakpoints.</p>
      
      <h2>Conclusion</h2>
      <p>CSS Grid is an essential tool for modern web development. Master it, and you'll find layout challenges that once seemed impossible become straightforward.</p>
    `,
    author: "Emily Rodriguez",
    authorBio: "CSS enthusiast and Frontend Developer passionate about beautiful, performant web experiences.",
    date: "November 25, 2024",
    readTime: "15 min read",
    category: "CSS",
  },
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPosts[slug] : null;

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 lg:pt-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h1 className="font-display text-3xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist.</p>
            <Button asChild>
              <Link to="/blog">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Article Header */}
        <article className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              {/* Back Link */}
              <Link 
                to="/blog" 
                className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>

              {/* Category Badge */}
              <Badge variant="secondary" className="mb-4">{post.category}</Badge>

              {/* Title */}
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                {post.title}
              </h1>

              {/* Excerpt */}
              <p className="text-xl text-muted-foreground mb-8">
                {post.excerpt}
              </p>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8 pb-8 border-b border-border">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
                <div className="flex-1" />
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Bookmark className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Featured Image Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl mb-12" />

              {/* Article Content */}
              <div 
                className="prose prose-lg max-w-none
                  prose-headings:font-display prose-headings:font-bold prose-headings:text-foreground
                  prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                  prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6
                  prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                  prose-strong:text-foreground"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Author Bio */}
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {post.author}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {post.authorBio}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
