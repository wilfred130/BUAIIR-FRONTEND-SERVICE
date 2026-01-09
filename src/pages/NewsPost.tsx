import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  Bookmark,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { NewsPostType } from "@/Types/blogTypes";

const NewsPost = () => {
  const location = useLocation();
  const post = location.state?.post as NewsPostType;
  const sortedContent = [...post.content].sort((a, b) => a.id - b.id);

  if (post.content.length < 1) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 lg:pt-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h1 className="font-display text-3xl font-bold mb-4">
              Article Not Found
            </h1>
            <p className="text-muted-foreground mb-8">
              The article you're looking for doesn't exist.
            </p>
            <Button asChild>
              <Link to="/news">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to News Feed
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
                to="/news"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to News Feed
              </Link>

              {/* Category Badge */}
              <Badge variant="secondary" className="mb-4">
                {post.category}
              </Badge>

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
              {/* <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl mb-12" /> */}
              <div className="aspect-video rounded-xl mb-12 overflow-hidden">
                {post.image ? (
                  <img
                    src={post.image}
                    alt="Blog cover"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
                )}
              </div>

              {/* Article Content */}
              <div>
                {sortedContent.map((section, index) => (
                  <div key={index}>
                    {section.subtitle && (
                      <h2 className="font-display text-xl lg:text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {section.subtitle}
                      </h2>
                    )}
                    {section.description && (
                      <p className="text-muted-foreground mb-4">
                        {section.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Author Bio */}

              {post.author && (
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
              )}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default NewsPost;
