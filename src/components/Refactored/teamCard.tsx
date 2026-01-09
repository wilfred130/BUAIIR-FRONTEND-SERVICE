import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Twitter } from "lucide-react";

interface PageProps {
  name: string;
  image: string;
  role: string;
  bio: string;
  expertise: string[];
  linkedin: string;
  twitter: string;
  email: string;
}

export default function TeamCard(member: PageProps) {
  return (
    <Card
      key={member.name}
      className="group overflow-hidden hover:shadow-card-hover transition-all duration-300"
    >
      <CardContent className="p-0">
        <div className="relative overflow-hidden">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-6">
          <h3 className="font-display text-xl font-bold text-foreground mb-1">
            {member.name}
          </h3>
          <p className="text-primary font-medium text-sm mb-3">{member.role}</p>
          <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {member.expertise.map((skill) => (
              <span
                key={skill}
                className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
              >
                {skill}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
              <a
                href={member.twitter}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
              <a href={`mailto:${member.email}`}>
                <Mail className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
