import { useEffect } from "react";
import { useNavigate, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-Auth";
import { useToast } from "@/hooks/use-toast";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/DashBoardSidebar";
import { NewsManager } from "@/components/dashboard/NewsManager";
import { PublicationsManager } from "@/components/dashboard/PublicationManager";
import { BlogManager } from "@/components/dashboard/BlogManager";
import { DashboardHome } from "@/components/dashboard/DashboardHome";
import { TeamManager } from "@/components/dashboard/TeamManager";
import { TeamInsightsManager } from "@/components/dashboard/TeamInsightsManager";
import { ProjectsManager } from "@/components/dashboard/ProjectManager";

const Dashboard = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed out successfully" });
    navigate("/");
  };

  const handleUpdate = () => {
    // Stats refresh not needed with sidebar layout
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <DashboardSidebar
          userEmail={user.email || ""}
          onSignOut={handleSignOut}
        />

        <main className="flex-1 flex flex-col">
          <header className="h-14 border-b border-border bg-background/95 backdrop-blur sticky top-0 z-40 flex items-center px-4">
            <SidebarTrigger />
          </header>

          <div className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<DashboardHome />} />
              <Route
                path="/blog"
                element={<BlogManager onUpdate={handleUpdate} />}
              />
              <Route
                path="/news"
                element={<NewsManager onUpdate={handleUpdate} />}
              />
              <Route
                path="/publications"
                element={<PublicationsManager onUpdate={handleUpdate} />}
              />
              <Route
                path="/team"
                element={<TeamManager onUpdate={handleUpdate} />}
              />
              <Route
                path="/insights"
                element={<TeamInsightsManager onUpdate={handleUpdate} />}
              />
              <Route
                path="/projects"
                element={<ProjectsManager onUpdate={handleUpdate} />}
              />
            </Routes>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
