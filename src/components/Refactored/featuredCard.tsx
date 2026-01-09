import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User } from "lucide-react";

interface postProps {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl?: string;
}

export default function PageHero(post: postProps) {
  return (
    <Card className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer overflow-hidden h-full">
      {/* <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5"></div> */}
      <div className="aspect-video rounded-t-xl overflow-hidden">
        {post.imageUrl ? (
          <img
            src={post.imageUrl}
            alt="Cover image"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
        )}
      </div>

      <CardContent className="p-6">
        <Badge variant="secondary" className="mb-3">
          {post.category}
        </Badge>
        <h3 className="font-display text-xl lg:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
          {post.title}
        </h3>
        <p className="text-muted-foreground mb-4">{post.excerpt}</p>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" />
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {post.date}
            </span>
          </div>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {post.readTime}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
