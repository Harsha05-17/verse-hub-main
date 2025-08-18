import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarCheck, 
  BookOpen, 
  MessageSquare, 
  Handshake, 
  TrendingUp, 
  LogOut,
  Settings,
  User,
} from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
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
  useSidebar,
} from '@/components/ui/sidebar';

import { useStore } from '@/store/useStore';


const adminNavItems = [
  { title: 'Dashboard', url: '/admin/dashboard', icon: LayoutDashboard },
  { title: 'Faculty Management', url: '/admin/faculty-management', icon: Users },
  { title: 'Recruitment', url: '/admin/recruitment', icon: Users },
  { title: 'Academics', url: '/admin/academics', icon: GraduationCap },
  { title: 'Attendance', url: '/admin/attendance', icon: CalendarCheck },
  { title: 'Research', url: '/admin/research', icon: BookOpen },
  { title: 'Feedback', url: '/admin/feedback', icon: MessageSquare },
  { title: 'Mentorship', url: '/admin/mentorship', icon: Handshake },
  { title: 'Performance', url: '/admin/performance', icon: TrendingUp },
  { title: 'Exit Management', url: '/admin/exit-management', icon: LogOut },
];

const facultyNavItems = [
  { title: 'Dashboard', url: '/faculty/dashboard', icon: LayoutDashboard },
  { title: 'My Courses', url: '/faculty/my-courses', icon: GraduationCap },
  { title: 'Attendance', url: '/faculty/attendance', icon: CalendarCheck },
  { title: 'Research', url: '/faculty/research', icon: BookOpen },
  { title: 'Feedback', url: '/faculty/feedback', icon: MessageSquare },
  { title: 'Mentorship', url: '/faculty/mentorship', icon: Handshake },
  { title: 'Performance', url: '/faculty/performance', icon: TrendingUp },
  { title: 'Exit Request', url: '/faculty/exit-request', icon: LogOut },
];

const adminSystemNavItems = [
  { title: 'Settings', url: '/admin/settings', icon: Settings },
  { title: 'Profile', url: '/admin/profile', icon: User },
];
const facultySystemNavItems = [
  { title: 'Settings', url: '/faculty/settings', icon: Settings },
  { title: 'Profile', url: '/faculty/profile', icon: User },
];


export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const { user } = useStore();

  const role = user?.role || localStorage.getItem('role');
  const mainNavItems = role === 'admin' ? adminNavItems : facultyNavItems;
  const systemNavItems = role === 'admin' ? adminSystemNavItems : facultySystemNavItems;

  const isActive = (path: string) => currentPath === path;

  const getNavClassName = (path: string) =>
    cn(
      "w-full justify-start transition-all duration-200 hover:bg-accent/50",
      isActive(path)
        ? "bg-gradient-primary text-primary-foreground shadow-soft hover:bg-gradient-primary/90"
        : "text-foreground"
    );

  return (
    <Sidebar 
      className="border-r bg-card shadow-soft"
      collapsible="icon"
    >
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-medium">
            <span className="text-lg font-bold text-white">FV</span>
          </div>
          {state === 'expanded' && (
            <div>
              <h2 className="text-lg font-bold bg-gradient-primary bg-clip-text text-transparent">
                FacultyVerse
              </h2>
              <p className="text-xs text-muted-foreground">University Hub</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground mb-2">
            {state === 'expanded' ? 'Main Navigation' : ''}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    className={getNavClassName(item.url)}
                    tooltip={state === 'collapsed' ? item.title : undefined}
                  >
                    <NavLink to={item.url}>
                      <item.icon className={cn(
                        "transition-all duration-200",
                        state === 'collapsed' ? "h-5 w-5" : "h-4 w-4 mr-3"
                      )} />
                      {state === 'expanded' && (
                        <span className="font-medium">{item.title}</span>
                      )}
                      {state === 'expanded' && isActive(item.url) && (
                        <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary-foreground/80" />
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-8">
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground mb-2">
            {state === 'expanded' ? 'System' : ''}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {systemNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    className={getNavClassName(item.url)}
                    tooltip={state === 'collapsed' ? item.title : undefined}
                  >
                    <NavLink to={item.url}>
                      <item.icon className={cn(
                        "transition-all duration-200",
                        state === 'collapsed' ? "h-5 w-5" : "h-4 w-4 mr-3"
                      )} />
                      {state === 'expanded' && (
                        <span className="font-medium">{item.title}</span>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <div className="text-xs text-muted-foreground text-center">
          {state === 'expanded' ? (
            <div>
              <p>© 2024 FacultyVerse</p>
              <p>University Management</p>
            </div>
          ) : (
            <div className="h-2 w-2 rounded-full bg-primary mx-auto" />
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}