import { Card, CardContent } from "../ui/card";
import { Button } from "@/components/ui/button";

interface PageProps {
  title: string;
  description: string;
  action: string;
}

export default function JoinTeamAction(item: PageProps) {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8">
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="p-8 md:p-12 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            {item.title}
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            {item.description}
          </p>
          <Button variant="secondary" size="lg">
            {item.action}
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
