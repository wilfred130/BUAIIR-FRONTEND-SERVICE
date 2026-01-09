import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink } from "lucide-react";

interface PubProps {
  title: string;
  authors: string;
  journal: string;
  year: string;
  type: string;
  abstract: string;
  doi: string;
}

export default function PublicationCard(pub: PubProps) {
  return (
    <Card className="hover:shadow-card-hover transition-all duration-300">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <Badge variant="outline">{pub.type}</Badge>
          <Badge variant="secondary">{pub.year}</Badge>
        </div>
        <CardTitle className="text-xl lg:text-2xl font-display hover:text-primary transition-colors cursor-pointer">
          {pub.title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{pub.authors}</p>
        <p className="text-sm font-medium text-primary">{pub.journal}</p>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">{pub.abstract}</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" size="sm">
            <FileText className="w-4 h-4 mr-2" />
            View PDF
          </Button>
          <Button variant="ghost" size="sm">
            <ExternalLink className="w-4 h-4 mr-2" />
            DOI: {pub.doi}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
