import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import PageHero from "@/components/Refactored/pageHero";
import FeaturedNewsCard from "@/components/Refactored/featuredNewsCard";
import RegularNewsCard from "@/components/Refactored/regularNewsCard";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "@/config/env";

const News = () => {
  const [featuredNews, setFeaturedNews] = useState([]);
  const [regularNews, setRegularNews] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/news`)
      .then((res) => res.json())
      .then((data) => {
        setFeaturedNews(data.slice(0, 2));
        setRegularNews(data.slice(2));
      })
      .catch((err) => console.log("Error while fetching news articles ", err));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Hero Section */}
        <PageHero
          badge="News & Updates"
          title="Latest News"
          description="Stay up to date with the latest announcement,
          product updates, and company news from Buaiir"
        />

        {/* Featured News */}
        <section className="py-16 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold mb-8">
              Featured Stories
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredNews.map((post, index) => (
                <Link key={index} to={`/news/${post.id}`} state={{ post }}>
                  <FeaturedNewsCard
                    category={post.category}
                    title={post.title}
                    excerpt={post.excerpt}
                    date={post.date}
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* All News */}
        {regularNews.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl font-bold mb-8">All News</h2>
              <div className="grid gap-4">
                {regularNews.map((post, index) => (
                  <Link key={index} to={`/news/${post.id}`} state={{ post }}>
                    <RegularNewsCard
                      category={post.category}
                      title={post.title}
                      excerpt={post.excerpt}
                      date={post.date}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default News;
