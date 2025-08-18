import AuthLayout from "./layout/AuthLayout";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/SignUp";
import NotFound from "./pages/NotFound";
import { ErrorBoundary } from "@/components/common/ErrorBoundary";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { useStore } from "@/store/useStore";

import AdminDashboard from "./pages/admin/Dashboard";
import FacultyManagement from "./pages/admin/FacultyManagement";
import Recruitment from "./pages/admin/Recruitment";
import Academics from "./pages/admin/Academics";
import Attendance from "./pages/admin/Attendance";
import Research from "./pages/admin/Research";
import Feedback from "./pages/admin/Feedback";
import Mentorship from "./pages/admin/Mentorship";
import Performance from "./pages/admin/Performance";
import ExitManagement from "./pages/admin/ExitManagement";
import AdminSettings from "./pages/admin/Settings";
import AdminProfile from "./pages/admin/Profile";
import FacultyDashboard from "./pages/faculty/Dashboard";
import NotificationDetail from "./pages/faculty/pages/NotificationDetail";
import MyCourses from "./pages/faculty/MyCourses";
import FacultyAttendance from "./pages/faculty/Attendance";
import FacultyResearch from "./pages/faculty/Research";
import FacultyFeedback from "./pages/faculty/Feedback";
import FacultyMentorship from "./pages/faculty/Mentorship";
import FacultyPerformance from "./pages/faculty/Performance";
import ExitRequest from "./pages/faculty/ExitRequest";
import FacultySettings from "./pages/faculty/Settings";
import FacultyProfile from "./pages/faculty/Profile";

const queryClient = new QueryClient();

const App = () => {
  const { theme, settings, user } = useStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    // Font size
    document.documentElement.style.fontSize = settings.preferences.fontSize === 'large' ? '18px' : settings.preferences.fontSize === 'small' ? '14px' : '16px';
    // High contrast
    if (settings.preferences.highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [theme, settings.preferences.fontSize, settings.preferences.highContrast]);

  const isAuthenticated = !!localStorage.getItem("isAuthenticated");
  const role = user?.role || localStorage.getItem("role");

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Auth pages layout */}
              <Route element={<AuthLayout />}>
                <Route path="/login" element={isAuthenticated ? <Navigate to={role === 'admin' ? '/admin/dashboard' : '/faculty/dashboard'} /> : <Login />} />
                <Route path="/signup" element={isAuthenticated ? <Navigate to={role === 'admin' ? '/admin/dashboard' : '/faculty/dashboard'} /> : <Signup />} />
              </Route>
              {/* Admin protected routes */}
              {isAuthenticated && role === 'admin' && (
                <Route path="/admin" element={
                  <SidebarProvider>
                    <div className="min-h-screen flex w-full bg-background">
                      <AppSidebar />
                      <div className="flex-1 flex flex-col overflow-hidden">
                        <Navbar />
                        <main className="flex-1 overflow-y-auto">
                          <Outlet />
                        </main>
                      </div>
                    </div>
                  </SidebarProvider>
                }>
                    <Route path="dashboard" element={<AdminDashboard />} /> // This line is kept as it is valid within the route context
                  <Route path="faculty-management" element={<FacultyManagement />} />
                  <Route path="recruitment" element={<Recruitment />} />
                  <Route path="academics" element={<Academics />} />
                  <Route path="attendance" element={<Attendance />} />
                  <Route path="research" element={<Research />} />
                  <Route path="feedback" element={<Feedback />} />
                  <Route path="mentorship" element={<Mentorship />} />
                  <Route path="performance" element={<Performance />} />
                  <Route path="exit-management" element={<ExitManagement />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route path="profile" element={<AdminProfile />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              )}
              {/* Faculty protected routes */}
              {isAuthenticated && role === 'faculty' && (
                <Route path="/faculty" element={
                  <SidebarProvider>
                    <div className="min-h-screen flex w-full bg-background">
                      <AppSidebar />
                      <div className="flex-1 flex flex-col overflow-hidden">
                        <Navbar />
                        <main className="flex-1 overflow-y-auto">
                          <Outlet />
                        </main>
                      </div>
                    </div>
                  </SidebarProvider>
                }>
                  <Route path="dashboard" element={<FacultyDashboard />} />
                  <Route path="notifications/:id" element={<NotificationDetail />} />
                  <Route path="my-courses" element={<MyCourses />} />
                  <Route path="attendance" element={<FacultyAttendance />} />
                  <Route path="research" element={<FacultyResearch />} />
                  <Route path="feedback" element={<FacultyFeedback />} />
                  <Route path="mentorship" element={<FacultyMentorship />} />
                  <Route path="performance" element={<FacultyPerformance />} />
                  <Route path="exit-request" element={<ExitRequest />} />
                  <Route path="settings" element={<FacultySettings />} />
                  <Route path="profile" element={<FacultyProfile />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              )}
              {/* My Courses shortcut: redirect to faculty my-courses if faculty */}
              <Route path="/my-courses" element={<Navigate to={role === 'faculty' ? '/faculty/my-courses' : '/dashboard'} />} />
              {/* Dashboard route: redirect to correct dashboard for user role */}
              <Route path="/dashboard" element={<Navigate to={role === 'admin' ? '/admin/dashboard' : '/faculty/dashboard'} />} />
              {/* Default route: redirect to login if not authenticated, else role dashboard */}
              <Route path="/" element={<Navigate to={isAuthenticated ? (role === 'admin' ? "/admin/dashboard" : "/faculty/dashboard") : "/login"} />} />
              {/* Catch-all for unauthorized access */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
