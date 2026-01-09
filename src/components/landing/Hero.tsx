import { HeroContent } from "../HeroComponents/HeroContentOld";
import HERO_IMAGE_URL from "@/data/HeroImage";

export function Hero() {
  const scrollToDemo = () => {
    const demoSection = document.getElementById("demo-video");
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[80vh] md:min-h-[110vh] bg-nav overflow-hidden flex items-center">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative flex sm:flex-row">
        {/* Hero Content */}
        <HeroContent onDemo={scrollToDemo} />
        {/* <div className="aspect-video rounded-xl mb-12 overflow-hidden">
          <img
            src={HERO_IMAGE_URL}
            alt="Buaiir laboratory"
            className="w-full h-full object-cover"
          />
        </div> */}
      </div>
    </section>
  );
}
