import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/blogPosts";
import PageHero from "@/components/Refactored/pageHero";
import FeaturedCard from "@/components/Refactored/featuredCard";
import BlogCard from "@/components/Refactored/blogCards";
import MoreButton from "@/components/Refactored/moreButton";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/config/env";

const Blog = () => {
  const [featuredPosts, setFeaturedPosts] = useState([]);
  const [regularPosts, setRegularPosts] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/blog`)
      .then((res) => res.json())
      .then((data) => {
        setFeaturedPosts(data.slice(0, 2));
        setRegularPosts(data.slice(2));
      })
      .then((err) => console.log("Error occured while fetching blogs ", err));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Hero Section */}
        <PageHero
          badge="Blog"
          title="Insights & Ideas"
          description="Explore articles, tutorials, and insights from our team on web development, design, and technology."
        />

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
            <h2 className="font-display text-2xl font-bold mb-8">
              Featured Articles
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post, index) => (
                <Link key={index} to={`/blog/${post.id}`} state={{ post }}>
                  <FeaturedCard
                    title={post.title}
                    excerpt={post.excerpt}
                    author={post.author}
                    date={post.date}
                    readTime={post.readTime}
                    category={post.category}
                    imageUrl={post.imageUrl}
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* All Posts */}
        {regularPosts.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl font-bold mb-8">
                All Articles
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularPosts.map((post, index) => (
                  <Link key={index} to={`/blog/${post.id}`} state={{ post }}>
                    <BlogCard
                      title={post.title}
                      excerpt={post.excerpt}
                      category={post.category}
                      author={post.author}
                      readTime={post.readTime}
                      imageUrl={post.imageUrl}
                    />
                  </Link>
                ))}
              </div>
              <MoreButton descrition="Load More Articles" />
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
