import { useState } from 'react';
import { 
  Calendar, 
  Users, 
  Clock, 
  TrendingUp,
  Download,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  BarChart3,
  PieChart
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { StatsCard } from '@/components/ui/stats-card';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadCSV } from '@/utils/fileUtils';

export default function Attendance() {
  const [searchTerm, setSearchTerm] = useState('');
  const { markAttendance, attendanceRecords, addNotification } = useStore();
  const { toast } = useToast();

  const handleMarkAttendance = () => {
    toast({
      title: "Attendance Marked",
      description: "Attendance has been marked successfully",
      variant: "default"
    });
  };

  const handleExportReport = () => {
    downloadCSV(attendanceRecords, 'attendance-report');
    toast({
      title: "Report Exported",
      description: "Attendance report downloaded successfully",
      variant: "default"
    });
  };
  const stats = [
    {
      title: 'Total Faculty',
      value: 247,
      icon: <Users className="h-5 w-5" />,
      description: 'Registered',
      trend: { value: 2.1, isPositive: true },
      variant: 'default' as const
    },
    {
      title: 'Present Today',
      value: 231,
      icon: <CheckCircle className="h-5 w-5" />,
      description: '93.5% attendance',
      trend: { value: 1.8, isPositive: true },
      variant: 'success' as const
    },
    {
      title: 'Late Arrivals',
      value: 8,
      icon: <Clock className="h-5 w-5" />,
      description: 'This week',
      trend: { value: 12.3, isPositive: false },
      variant: 'warning' as const
    },
    {
      title: 'Avg. Attendance',
      value: '94.2%',
      icon: <TrendingUp className="h-5 w-5" />,
      description: 'This month',
      trend: { value: 3.5, isPositive: true },
      variant: 'primary' as const
    }
  ];

  const attendanceData = [
    { 
      id: 'F001', 
      name: 'Dr. Sarah Johnson', 
      department: 'Computer Science',
      status: 'present',
      checkIn: '08:45 AM',
      checkOut: '05:30 PM',
      hours: '8h 45m',
      weeklyRate: 95
    },
    { 
      id: 'F002', 
      name: 'Prof. Michael Chen', 
      department: 'Mathematics',
      status: 'present',
      checkIn: '09:00 AM',
      checkOut: '06:00 PM',
      hours: '9h 00m',
      weeklyRate: 100
    },
    { 
      id: 'F003', 
      name: 'Dr. Emily Rodriguez', 
      department: 'Physics',
      status: 'late',
      checkIn: '09:15 AM',
      checkOut: '--',
      hours: '--',
      weeklyRate: 88
    },
    { 
      id: 'F004', 
      name: 'Prof. David Wilson', 
      department: 'Chemistry',
      status: 'absent',
      checkIn: '--',
      checkOut: '--',
      hours: '--',
      weeklyRate: 92
    },
    { 
      id: 'F005', 
      name: 'Dr. Lisa Thompson', 
      department: 'Biology',
      status: 'present',
      checkIn: '08:30 AM',
      checkOut: '05:45 PM',
      hours: '9h 15m',
      weeklyRate: 98
    },
    { 
      id: 'F006', 
      name: 'Prof. Robert Kumar', 
      department: 'English',
      status: 'present',
      checkIn: '09:05 AM',
      checkOut: '--',
      hours: '--',
      weeklyRate: 90
    }
  ];

  const departmentStats = [
    { name: 'Computer Science', present: 45, total: 48, rate: 93.8 },
    { name: 'Mathematics', present: 32, total: 35, rate: 91.4 },
    { name: 'Physics', present: 28, total: 30, rate: 93.3 },
    { name: 'Chemistry', present: 25, total: 28, rate: 89.3 },
    { name: 'Biology', present: 31, total: 33, rate: 93.9 },
    { name: 'English', present: 22, total: 25, rate: 88.0 }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'late':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'absent':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge variant="default" className="bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900 dark:text-green-300">Present</Badge>;
      case 'late':
        return <Badge variant="default" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900 dark:text-yellow-300">Late</Badge>;
      case 'absent':
        return <Badge variant="destructive">Absent</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-hero border-b">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative container py-12">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl font-bold mb-4">
              Attendance Management
            </h1>
            <p className="text-lg opacity-90 mb-6">
              Track and manage faculty attendance with real-time insights
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm" onClick={handleMarkAttendance}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Mark Attendance
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" onClick={handleExportReport}>
                <Download className="mr-2 h-4 w-4" />
                Export Report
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Attendance Table */}
          <div className="lg:col-span-2">
            <Card className="shadow-soft">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Today's Attendance
                    </CardTitle>
                    <CardDescription>
                      Faculty attendance for {new Date().toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        <SelectItem value="cs">Computer Science</SelectItem>
                        <SelectItem value="math">Mathematics</SelectItem>
                        <SelectItem value="physics">Physics</SelectItem>
                        <SelectItem value="chemistry">Chemistry</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="icon">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input 
                      placeholder="Search faculty..." 
                      className="pl-10" 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Faculty</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Check In</TableHead>
                      <TableHead>Check Out</TableHead>
                      <TableHead>Hours</TableHead>
                      <TableHead>Weekly %</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendanceData.map((faculty) => (
                      <TableRow key={faculty.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{faculty.name}</div>
                            <div className="text-sm text-muted-foreground">{faculty.id}</div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{faculty.department}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {getStatusIcon(faculty.status)}
                            {getStatusBadge(faculty.status)}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{faculty.checkIn}</TableCell>
                        <TableCell className="text-sm">{faculty.checkOut}</TableCell>
                        <TableCell className="text-sm font-medium">{faculty.hours}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-12 text-sm font-medium">{faculty.weeklyRate}%</div>
                            <Progress value={faculty.weeklyRate} className="w-16 h-2" />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-6">
            {/* Department Stats */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Department Overview
                </CardTitle>
                <CardDescription>Attendance by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentStats.map((dept, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{dept.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {dept.present}/{dept.total}
                        </span>
                      </div>
                      <Progress value={dept.rate} className="h-2" />
                      <div className="text-xs text-muted-foreground text-right">
                        {dept.rate}% present
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Bulk Mark Present
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Export Monthly Report
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Calendar className="mr-2 h-4 w-4" />
                  View Calendar
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <AlertCircle className="mr-2 h-4 w-4" />
                  Send Reminders
                </Button>
              </CardContent>
            </Card>

            {/* Attendance Summary */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Monthly Summary</CardTitle>
                <CardDescription>November 2024</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg dark:bg-green-950">
                    <div className="text-2xl font-bold text-green-700 dark:text-green-300">94.2%</div>
                    <div className="text-xs text-green-600 dark:text-green-400">Average</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg dark:bg-blue-950">
                    <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">22</div>
                    <div className="text-xs text-blue-600 dark:text-blue-400">Working Days</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Perfect Attendance</span>
                    <span className="font-medium">156 faculty</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Late Arrivals</span>
                    <span className="font-medium">23 instances</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Absent Days</span>
                    <span className="font-medium">41 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}