import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FileText,
  Newspaper,
  BookOpen,
  Users,
  Quote,
  FolderOpen,
} from "lucide-react";

interface Stats {
  blogPosts: number;
  news: number;
  publications: number;
  teamMembers: number;
  teamInsights: number;
  researchAreas: number;
  projects: number;
}
import { API_BASE_URL } from "@/config/env";

export function DashboardHome() {
  const [stats, setStats] = useState<Stats>({
    blogPosts: 0,
    news: 0,
    publications: 0,
    teamMembers: 0,
    teamInsights: 0,
    researchAreas: 0,
    projects: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          blogRes,
          newsRes,
          paperRes,
          researchAreasRes,
          researchMembersRes,
          teamInsightRes,
          projectsRes,
        ] = await Promise.all([
          fetch(`${API_BASE_URL}/blog/count`),
          fetch(`${API_BASE_URL}/news/count`),
          fetch(`${API_BASE_URL}/papers/count`),
          fetch(`${API_BASE_URL}/research-areas/count`),
          fetch(`${API_BASE_URL}/team/count`),
          fetch(`${API_BASE_URL}/team-insights/count`),
          fetch(`${API_BASE_URL}/projects/count`),
        ]);

        const [
          blogCount,
          newsCount,
          paperCount,
          researchAreaCount,
          researchMemberCount,
          teamInsightCount,
          projectsCount,
        ] = await Promise.all([
          blogRes.json(),
          newsRes.json(),
          paperRes.json(),
          researchAreasRes.json(),
          researchMembersRes.json(),
          teamInsightRes.json(),
          projectsRes.json(),
        ]);

        setStats({
          blogPosts: blogCount.count || 0,
          news: newsCount.count || 0,
          publications: paperCount.count || 0,
          teamMembers: researchMemberCount.count || 0,
          teamInsights: teamInsightCount.count || 0,
          researchAreas: researchAreaCount.count || 0,
          projects: projectsCount.count || 0,
        });
      } catch (err) {
        console.log(`Network error occured while fetching stats ${err}`);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Projects",
      value: stats.projects,
      icon: FolderOpen,
      description: "Research projects",
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
    },
    {
      title: "Blog Posts",
      value: stats.blogPosts,
      icon: FileText,
      description: "Total blog articles",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "News Articles",
      value: stats.news,
      icon: Newspaper,
      description: "News items published",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Publications",
      value: stats.publications,
      icon: BookOpen,
      description: "Research publications",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Team Members",
      value: stats.teamMembers,
      icon: Users,
      description: "Active team members",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Team Insights",
      value: stats.teamInsights,
      icon: Quote,
      description: "Featured quotes",
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here's an overview of your content.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {statCards.map((stat) => (
          <Card key={stat.title} className="border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="h-8 w-16 bg-muted animate-pulse rounded" />
              ) : (
                <div className="text-3xl font-bold text-foreground">
                  {stat.value}
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-lg font-display">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">
            Use the sidebar navigation to manage your content. You can add,
            edit, and delete blog posts, news articles, publications, team
            members, and team insights.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
