import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import PageHero from "@/components/Refactored/pageHero";
import PublicationCard from "@/components/Refactored/publicationCard";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/config/env";

const Publications = () => {
  const [publications, setPublications] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/papers`)
      .then((res) => res.json())
      .then((data) => setPublications(data))
      .catch((err) => console.log("Error fetching publications ", err));
  }, []);

  return (
    <div className="min-h-screen bg-background mt-0">
      <Navbar />
      <main className="pt-24 lg:pt-32">
        {/* Hero Section */}

        <PageHero
          badge="Publications"
          title="Our Research Publications"
          description="Explore our peer-reviewed publications, conference papers,
           and technical reports advancing the field of technology and innovation."
        />

        {/* Publications List */}
        <section className="py-16 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6">
              {publications.map((pub, index) => (
                <PublicationCard
                  key={index}
                  title={pub.title}
                  authors={pub.authors}
                  journal={pub.journal}
                  year={pub.year}
                  type={pub.type}
                  abstract={pub.abstract}
                  doi={pub.doi}
                />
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
