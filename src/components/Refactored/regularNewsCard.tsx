import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface newsProps {
  category: string;
  title: string;
  excerpt: string;
  date: string;
}

export default function RegularNewsCard(item: newsProps) {
  return (
    <Card className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">{item.category}</Badge>
              <span className="text-sm text-muted-foreground">{item.date}</span>
            </div>
            <h3 className="font-display text-lg font-semibold group-hover:text-primary transition-colors">
              {item.title}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">{item.excerpt}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
      </CardContent>
    </Card>
  );
}
