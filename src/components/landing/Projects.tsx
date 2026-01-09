import BlogCard from "../Refactored/blogCards";
import { useState, useEffect } from "react";
import { API_BASE_URL } from "@/config/env";

export function Projects() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    fetch(`${API_BASE_URL}/projects`)
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error fetching projects:", error));
  }, []);

  return (
    <section id="pricing" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Programs
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground">
            Current <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our ongoing projects and join the journey. Start small,
            scale as you contribute
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <BlogCard
              key={post.id}
              title={post.title}
              excerpt={post.excerpt}
              readTime={post.readTime}
              category={post.category}
              author={post.author}
              imageUrl={post.imageUrl}
            />
          ))}
        </div>
        {/* <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-200">
          <Link to="/research">
            <Button variant="hero" size="xl">
              Explore more
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div> */}
      </div>
    </section>
  );
}
