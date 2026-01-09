import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import VideoThumbnail from "@/components/media/image";

export default function PostCard({ post, index, imageUrl }) {
  return (
    <Link key={index} to={`/blog/${post.slug}`}>
      <Card className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer overflow-hidden h-full">
        {/* <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5"></div> */}
        <VideoThumbnail imageUrl={imageUrl} />

        <CardContent className="p-6">
          {post.category && (
            <Badge variant="secondary" className="mb-3">
              {post.category}
            </Badge>
          )}
          <h3 className="font-display text-xl lg:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <p className="text-muted-foreground mb-4">{post.excerpt}</p>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
              {post.author && (
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {post.author}
                </span>
              )}
              {post.date && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {post.date}
                </span>
              )}
            </div>
            {post.readTime && (
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {post.readTime}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
