import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import OverviewVideoCard from "../media/video";
import VideoThumbnail from "../media/image";

interface postProps {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  imageUrl?: string;
}

export default function BlogCard(post: postProps) {
  return (
    <Card className="hover:shadow-card-hover transition-all duration-300 group cursor-pointer h-full">
      {/* {post.imageUrl ? (
        <VideoThumbnail imageUrl={post.imageUrl} />
      ) : (
        <div className="aspect-video bg-gradient-to-br from-muted to-muted/50"></div>
      )} */}

      {post.imageUrl ? (
        <img
          src={post.imageUrl}
          alt="Blog cover"
          className="aspect-video w-full object-cover rounded-t-xl"
        />
      ) : (
        <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-xl" />
      )}

      <CardContent className="p-5">
        <Badge variant="outline" className="mb-2">
          {post.category}
        </Badge>
        <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{post.author}</span>
          <span>{post.readTime}</span>
        </div>
      </CardContent>
    </Card>
  );
}
