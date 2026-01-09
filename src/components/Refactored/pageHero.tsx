import { Badge } from "@/components/ui/badge";

interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
}

export default function PageHero(pageProps: PageHeroProps) {
  return (
    <section className="py-16 lg:py-24 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Badge variant="secondary" className="mb-4">
            {pageProps.badge}
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            {pageProps.title}
          </h1>
          <p className="text-xl text-muted-foreground">
            {pageProps.description}
          </p>
        </div>
      </div>
    </section>
  );
}
