import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";

interface NewsProps {
  category: string;
  title: string;
  date: string;
  excerpt: string;
}

export default function FeaturedNewsCard(item: NewsProps) {
  return (
    <Card className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="default">{item.category}</Badge>
          <span className="text-sm text-muted-sforeground flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {item.date}
          </span>
        </div>
        <CardTitle className="text-xl lg:text-2xl font-display group-hover:text-primary transition-colors">
          {item.title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">{item.excerpt}</p>
        <Button
          variant="ghost"
          className="p-0 h-auto font-semibold group-hover:text-primary"
        >
          Read more{" "}
          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardContent>
    </Card>
  );
}
