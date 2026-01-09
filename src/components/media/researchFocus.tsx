import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ResearchCard({ area }) {
  return (
    <Card className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer h-full">
      
      {/* Card Header */}
      <CardHeader>
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
          {area.icon && <area.icon className="w-6 h-6 text-primary" />}
        </div>
        <CardTitle className="font-display text-xl group-hover:text-primary transition-colors">
          {area.title}
        </CardTitle>
      </CardHeader>

      {/* Card Content */}
      <CardContent>
        <p className="text-muted-foreground mb-4">{area.description}</p>

        {/* Topics */}
        <div className="flex flex-wrap gap-2 mb-4">
          {area.topics?.map((topic, topicIndex) => (
            <Badge key={topicIndex} variant="outline" className="text-xs">
              {topic}
            </Badge>
          ))}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
          <span>{area.papers} papers</span>
          <span>{area.researchers} researchers</span>
        </div>
      </CardContent>
    </Card>
  );
}
