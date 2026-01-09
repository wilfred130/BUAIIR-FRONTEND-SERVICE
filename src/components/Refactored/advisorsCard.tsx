import { Card } from "../ui/card";
import { CardContent } from "../ui/card";

interface PageProps {
  name: string;
  image: string;
  role: string;
  affiliation: string;
}

export default function AdvisorsCard(advisor: PageProps) {
  return (
    <Card
      key={advisor.name}
      className="text-center hover:shadow-card-hover transition-all duration-300"
    >
      <CardContent className="p-6">
        <img
          src={advisor.image}
          alt={advisor.name}
          className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
        />
        <h3 className="font-display text-lg font-bold text-foreground mb-1">
          {advisor.name}
        </h3>
        <p className="text-primary text-sm font-medium mb-1">{advisor.role}</p>
        <p className="text-muted-foreground text-sm">{advisor.affiliation}</p>
      </CardContent>
    </Card>
  );
}
