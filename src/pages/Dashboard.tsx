import { useState } from 'react';
import { logout, useAuthGuard } from '../hooks/useAuth';
import { 
  Users, 
  UserCheck, 
  BookOpen, 
  TrendingUp, 
  Calendar,
  FileText,
  Award,
  AlertCircle,
  Download,
  Plus
} from 'lucide-react';
import { StatsCard } from '@/components/ui/stats-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadCSV } from '@/utils/fileUtils';
import MeetingModal from '@/components/common/MeetingModal';

export default function Dashboard() {
  useAuthGuard();
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const { faculty, meetings, notifications, user } = useStore();
  const { toast } = useToast();

  const handleDownloadReport = () => {
    const reportData = faculty.map(f => ({
      Name: f.name,
      Department: f.department,
      Position: f.position,
      Email: f.email,
      Phone: f.phone,
      'Hire Date': f.hireDate,
      Status: f.status
    }));

    downloadCSV(reportData, 'faculty-dashboard-report');
    
    toast({
      title: "Report Downloaded",
      description: "Faculty dashboard report has been downloaded successfully",
      variant: "default"
    });
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'schedule':
        setIsMeetingModalOpen(true);
        break;
      case 'report':
        handleDownloadReport();
        break;
      case 'review':
        toast({
          title: "Performance Reviews",
          description: "Redirecting to performance review section...",
          variant: "default"
        });
        break;
      case 'course':
        toast({
          title: "Course Management",
          description: "Redirecting to course management section...",
          variant: "default"
        });
        break;
      default:
        break;
    }
  };
  const stats = [
    {
      title: 'Total Faculty',
      value: 247,
      icon: <Users className="h-5 w-5" />,
      description: 'Active members',
      trend: { value: 8.2, isPositive: true },
      variant: 'primary' as const
    },
    {
      title: 'Present Today',
      value: 231,
      icon: <UserCheck className="h-5 w-5" />,
      description: '93.5% attendance',
      trend: { value: 2.1, isPositive: true },
      variant: 'success' as const
    },
    {
      title: 'Active Courses',
      value: 156,
      icon: <BookOpen className="h-5 w-5" />,
      description: 'This semester',
      trend: { value: 12, isPositive: true },
      variant: 'default' as const
    },
    {
      title: 'Performance Score',
      value: '4.6/5.0',
      icon: <TrendingUp className="h-5 w-5" />,
      description: 'Average rating',
      trend: { value: 0.3, isPositive: true },
      variant: 'primary' as const
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'recruitment',
      title: 'New Faculty Application',
      description: 'Dr. Michael Roberts applied for Computer Science Department',
      time: '2 hours ago',
      status: 'pending'
    },
    {
      id: 2,
      type: 'performance',
      title: 'Performance Review Completed',
      description: 'Dr. Sarah Johnson - Mathematics Department',
      time: '4 hours ago',
      status: 'completed'
    },
    {
      id: 3,
      type: 'research',
      title: 'Research Grant Approved',
      description: 'AI in Education - $50,000 grant approved',
      time: '1 day ago',
      status: 'approved'
    },
    {
      id: 4,
      type: 'attendance',
      title: 'Monthly Attendance Report',
      description: 'November 2024 attendance summary available',
      time: '2 days ago',
      status: 'available'
    }
  ];

  const upcomingDeadlines = [
    {
      title: 'Performance Reviews',
      description: '15 faculty reviews due',
      dueDate: 'Dec 15, 2024',
      priority: 'high'
    },
    {
      title: 'Course Planning',
      description: 'Spring 2025 semester planning',
      dueDate: 'Dec 20, 2024',
      priority: 'medium'
    },
    {
      title: 'Research Proposals',
      description: '8 proposals awaiting review',
      dueDate: 'Dec 25, 2024',
      priority: 'low'
    }
  ];

  const departmentProgress = [
    { name: 'Computer Science', completion: 85, total: 45, active: 38 },
    { name: 'Mathematics', completion: 72, total: 32, active: 23 },
    { name: 'Physics', completion: 90, total: 28, active: 25 },
    { name: 'Chemistry', completion: 68, total: 35, active: 24 },
    { name: 'Biology', completion: 78, total: 40, active: 31 }
  ];

  return (
    <div className="min-h-screen bg-background">
  {/* Top right logout button removed as per user request */}
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-hero border-b">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative container py-12">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl font-bold mb-4">
              Welcome to FacultyVerse Dashboard
            </h1>
            <p className="text-lg opacity-90 mb-6">
              Your comprehensive faculty management system for modern universities
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm"
                onClick={() => handleQuickAction('schedule')}
              >
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Meeting
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 hover:bg-white/20 border-white/30 text-white"
                onClick={() => handleQuickAction('report')}
              >
                <FileText className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activities */}
          <div className="lg:col-span-2">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Recent Activities
                </CardTitle>
                <CardDescription>
                  Latest updates and activities across the faculty management system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4 p-4 rounded-lg bg-accent/30 hover:bg-accent/50 transition-smooth">
                      <div className="h-10 w-10 rounded-lg bg-gradient-primary/10 flex items-center justify-center">
                        {activity.type === 'recruitment' && <Users className="h-5 w-5 text-primary" />}
                        {activity.type === 'performance' && <TrendingUp className="h-5 w-5 text-primary" />}
                        {activity.type === 'research' && <BookOpen className="h-5 w-5 text-primary" />}
                        {activity.type === 'attendance' && <Calendar className="h-5 w-5 text-primary" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm">{activity.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {activity.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {activity.description}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Content */}
          <div className="space-y-6">
            {/* Upcoming Deadlines */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-500" />
                  Upcoming Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingDeadlines.map((deadline, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm">{deadline.title}</h4>
                        <Badge 
                          variant={
                            deadline.priority === 'high' ? 'destructive' : 
                            deadline.priority === 'medium' ? 'default' : 'secondary'
                          }
                          className="text-xs"
                        >
                          {deadline.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {deadline.description}
                      </p>
                      <p className="text-xs font-medium text-primary">
                        Due: {deadline.dueDate}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Department Progress */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg">Department Overview</CardTitle>
                <CardDescription>Faculty completion rates by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentProgress.map((dept, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{dept.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {dept.active}/{dept.total}
                        </span>
                      </div>
                      <Progress value={dept.completion} className="h-2" />
                      <div className="text-xs text-muted-foreground text-right">
                        {dept.completion}% complete
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used features and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="faculty" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="faculty">Faculty</TabsTrigger>
                <TabsTrigger value="academic">Academic</TabsTrigger>
                <TabsTrigger value="research">Research</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>
              <TabsContent value="faculty" className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => window.location.href = '/recruitment'}>
                    <Users className="h-6 w-6" />
                    <span className="text-sm">Add Faculty</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => window.location.href = '/attendance'}>
                    <UserCheck className="h-6 w-6" />
                    <span className="text-sm">Mark Attendance</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => window.location.href = '/performance'}>
                    <TrendingUp className="h-6 w-6" />
                    <span className="text-sm">Performance Review</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleQuickAction('review')}>
                    <Award className="h-6 w-6" />
                    <span className="text-sm">Awards</span>
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="academic" className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => window.location.href = '/academics'}>
                    <BookOpen className="h-6 w-6" />
                    <span className="text-sm">Course Planning</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => handleQuickAction('schedule')}>
                    <Calendar className="h-6 w-6" />
                    <span className="text-sm">Schedule</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => window.location.href = '/academics'}>
                    <FileText className="h-6 w-6" />
                    <span className="text-sm">Curriculum</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => window.location.href = '/mentorship'}>
                    <Users className="h-6 w-6" />
                    <span className="text-sm">Student Groups</span>
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="research" className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <BookOpen className="h-6 w-6" />
                    <span className="text-sm">New Project</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <FileText className="h-6 w-6" />
                    <span className="text-sm">Publications</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Award className="h-6 w-6" />
                    <span className="text-sm">Grants</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Users className="h-6 w-6" />
                    <span className="text-sm">Collaborations</span>
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="reports" className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <TrendingUp className="h-6 w-6" />
                    <span className="text-sm">Analytics</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <FileText className="h-6 w-6" />
                    <span className="text-sm">Generate Report</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Calendar className="h-6 w-6" />
                    <span className="text-sm">Monthly Summary</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Users className="h-6 w-6" />
                    <span className="text-sm">Department Stats</span>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Meeting Modal */}
      <MeetingModal 
        isOpen={isMeetingModalOpen} 
        onClose={() => setIsMeetingModalOpen(false)} 
      />
    </div>
  );
}