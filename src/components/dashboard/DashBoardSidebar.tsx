import {
  FileText,
  Newspaper,
  BookOpen,
  Users,
  Home,
  LogOut,
  FolderOpen,
  Quote,
  LayoutDashboard,
} from "lucide-react";
import { Link } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const menuItems = [
  { title: "Overview", url: "/dashboard", icon: LayoutDashboard },
  { title: "Projects", url: "/dashboard/projects", icon: FolderOpen },
  { title: "Blog Posts", url: "/dashboard/blog", icon: FileText },
  { title: "News", url: "/dashboard/news", icon: Newspaper },
  { title: "Publications", url: "/dashboard/publications", icon: BookOpen },
  { title: "Team Members", url: "/dashboard/team", icon: Users },
  { title: "Team Insights", url: "/dashboard/insights", icon: Quote },
];

interface DashboardSidebarProps {
  userEmail: string;
  onSignOut: () => void;
}

export function DashboardSidebar({
  userEmail,
  onSignOut,
}: DashboardSidebarProps) {
  return (
    <Sidebar className="border-r border-border">
      <SidebarHeader className="p-4 border-b border-border">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-display font-bold text-lg">
              W
            </span>
          </div>
          <span className="font-display font-bold text-xl text-foreground">
            Dashboard
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Content Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-muted/50 transition-colors"
                      activeClassName="bg-primary/10 text-primary font-medium"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border space-y-3">
        <div className="text-sm text-muted-foreground truncate">
          {userEmail}
        </div>
        <div className="flex flex-col gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            asChild
          >
            <Link to="/">
              <Home className="h-4 w-4 mr-2" /> View Site
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            onClick={onSignOut}
          >
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
