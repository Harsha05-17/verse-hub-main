import { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Eye,
  Download,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { StatsCard } from '@/components/ui/stats-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadCSV, downloadMockFile } from '@/utils/fileUtils';
import FacultyModal from '@/components/common/FacultyModal';

export default function Recruitment() {
  const [isFacultyModalOpen, setIsFacultyModalOpen] = useState(false);
  const [isInterviewOpen, setIsInterviewOpen] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState<null | { id: number; name: string; position: string }>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [newPosition, setNewPosition] = useState({
    title: '',
    department: '',
    level: '',
    deadline: ''
  });
  
  const { faculty, addNotification } = useStore();
  const { toast } = useToast();

  // Filter faculty based on search and filters
  const filteredFaculty = faculty.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         f.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === 'all' || f.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || f.status === statusFilter;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const handleDownloadReport = () => {
    const reportData = filteredFaculty.map(f => ({
      Name: f.name,
      Email: f.email,
      Department: f.department,
      Position: f.position,
      Phone: f.phone,
      'Hire Date': f.hireDate,
      Status: f.status
    }));

    downloadCSV(reportData, 'faculty-recruitment-report');
    
    toast({
      title: "Report Downloaded",
      description: "Faculty recruitment report has been downloaded successfully",
      variant: "default"
    });
  };

  const handleViewDetails = (facultyId: string) => {
    const faculty = filteredFaculty.find(f => f.id === facultyId);
    if (faculty) {
      toast({
        title: "Faculty Details",
        description: `Viewing details for ${faculty.name}`,
        variant: "default"
      });
    }
  };
  const [selectedTab, setSelectedTab] = useState('overview');

  const stats = [
    {
      title: 'Active Positions',
      value: 12,
      icon: <Users className="h-5 w-5" />,
      description: 'Open positions',
      trend: { value: 3, isPositive: true },
      variant: 'primary' as const
    },
    {
      title: 'Applications',
      value: 89,
      icon: <FileText className="h-5 w-5" />,
      description: 'This month',
      trend: { value: 15, isPositive: true },
      variant: 'success' as const
    },
    {
      title: 'Interviews Scheduled',
      value: 24,
      icon: <Calendar className="h-5 w-5" />,
      description: 'Next 2 weeks',
      trend: { value: 8, isPositive: true },
      variant: 'default' as const
    },
    {
      title: 'Avg. Time to Hire',
      value: '28 days',
      icon: <Clock className="h-5 w-5" />,
      description: 'Department average',
      trend: { value: 5, isPositive: false },
      variant: 'warning' as const
    }
  ];

  const applications = [
    {
      id: 1,
      name: 'Dr. Michael Roberts',
      position: 'Computer Science Professor',
      department: 'Computer Science',
      status: 'interview',
      appliedDate: '2024-11-15',
      experience: '8 years',
      education: 'PhD Computer Science, MIT',
      rating: 4.5,
      avatar: undefined
    },
    {
      id: 2,
      name: 'Dr. Sarah Johnson',
      position: 'Mathematics Associate Professor',
      department: 'Mathematics',
      status: 'review',
      appliedDate: '2024-11-12',
      experience: '6 years',
      education: 'PhD Mathematics, Stanford',
      rating: 4.8,
      avatar: undefined
    },
    {
      id: 3,
      name: 'Dr. Emily Chen',
      position: 'Physics Assistant Professor',
      department: 'Physics',
      status: 'approved',
      appliedDate: '2024-11-10',
      experience: '4 years',
      education: 'PhD Physics, Harvard',
      rating: 4.7,
      avatar: undefined
    },
    {
      id: 4,
      name: 'Dr. James Wilson',
      position: 'Chemistry Professor',
      department: 'Chemistry',
      status: 'pending',
      appliedDate: '2024-11-08',
      experience: '10 years',
      education: 'PhD Chemistry, Caltech',
      rating: 4.3,
      avatar: undefined
    }
  ];

const [openPositions, setOpenPositions] = useState([
  {
    id: 1,
    title: 'Computer Science Professor',
    department: 'Computer Science',
    type: 'Full-time',
    level: 'Professor',
    deadline: '2024-12-31',
    applications: 23,
    status: 'active'
  },
  {
    id: 2,
    title: 'Mathematics Associate Professor',
    department: 'Mathematics',
    type: 'Full-time',
    level: 'Associate Professor',
    deadline: '2024-12-25',
    applications: 18,
    status: 'active'
  },
  {
    id: 3,
    title: 'Physics Research Fellow',
    department: 'Physics',
    type: 'Contract',
    level: 'Fellow',
    deadline: '2024-12-20',
    applications: 15,
    status: 'active'
  }
]);

  const getStatusColor = (status: string): BadgeProps['variant'] => {
    switch (status) {
      case 'approved': return 'default';
      case 'interview': return 'outline';
      case 'review': return 'secondary';
      case 'pending': return 'secondary';
      case 'rejected': return 'destructive';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'interview': return <MessageSquare className="h-4 w-4" />;
      case 'review': return <Eye className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'rejected': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handleCreatePosition = () => {
    if (!newPosition.title || !newPosition.department || !newPosition.level || !newPosition.deadline) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all fields to create a position',
        variant: 'destructive'
      });
      return;
    }
    setOpenPositions(prev => [
      ...prev,
      {
        id: prev.length ? Math.max(...prev.map(p => p.id)) + 1 : 1,
        title: newPosition.title,
        department: newPosition.department,
        type: 'Full-time',
        level: newPosition.level,
        deadline: newPosition.deadline,
        applications: 0,
        status: 'active'
      }
    ]);
    setNewPosition({ title: '', department: '', level: '', deadline: '' });
    toast({ title: 'Position Created', description: 'New position added successfully', variant: 'default' });
  };

  const openInterviewModal = (app: { id: number; name: string; position: string }) => {
    setSelectedApplicant(app);
    setIsInterviewOpen(true);
  };

  const handleScheduleInterview = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const date = (form.elements.namedItem('date') as HTMLInputElement).value;
    const time = (form.elements.namedItem('time') as HTMLInputElement).value;
    const mode = (form.elements.namedItem('mode') as HTMLSelectElement).value;
    if (!date || !time) {
      toast({ title: 'Validation Error', description: 'Please select date and time', variant: 'destructive' });
      return;
    }
    toast({
      title: 'Interview Scheduled',
      description: `${selectedApplicant?.name} on ${date} at ${time} (${mode})`,
      variant: 'default'
    });
    setIsInterviewOpen(false);
    setSelectedApplicant(null);
  };

  const handleGenerateOffer = (name: string, position: string) => {
    const content = `Offer Letter\n\nDear ${name},\n\nWe are pleased to offer you the position of ${position}.`;
    downloadMockFile('offer-letter.pdf', content);
    toast({ title: 'Offer Letter Generated', description: 'Offer letter has been downloaded', variant: 'default' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-gradient-secondary">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Faculty Recruitment</h1>
              <p className="text-muted-foreground mt-2">
                Manage job postings, applications, and the hiring process
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={handleDownloadReport}>
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-primary hover:bg-gradient-primary/90 shadow-soft">
                    <Plus className="mr-2 h-4 w-4" />
                    New Position
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>Create New Position</DialogTitle>
                    <DialogDescription>
                      Add a new faculty position to start the recruitment process.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Position Title</label>
                      <Input placeholder="e.g., Computer Science Professor" value={newPosition.title} onChange={(e) => setNewPosition({ ...newPosition, title: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Department</label>
                        <Input placeholder="Department" value={newPosition.department} onChange={(e) => setNewPosition({ ...newPosition, department: e.target.value })} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Level</label>
                        <Input placeholder="Professor/Associate/Assistant" value={newPosition.level} onChange={(e) => setNewPosition({ ...newPosition, level: e.target.value })} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Application Deadline</label>
                      <Input type="date" value={newPosition.deadline} onChange={(e) => setNewPosition({ ...newPosition, deadline: e.target.value })} />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button onClick={handleCreatePosition}>Create Position</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="positions">Open Positions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recruitment Pipeline */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle>Recruitment Pipeline</CardTitle>
                  <CardDescription>Current status of recruitment activities</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Applications Received</span>
                        <span>89/100</span>
                      </div>
                      <Progress value={89} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Under Review</span>
                        <span>45/89</span>
                      </div>
                      <Progress value={51} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Interviews Scheduled</span>
                        <span>24/45</span>
                      </div>
                      <Progress value={53} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Final Approvals</span>
                        <span>8/24</span>
                      </div>
                      <Progress value={33} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>Latest recruitment updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        action: 'New application received',
                        candidate: 'Dr. Michael Roberts',
                        position: 'Computer Science Professor',
                        time: '2 hours ago'
                      },
                      {
                        action: 'Interview scheduled',
                        candidate: 'Dr. Sarah Johnson',
                        position: 'Mathematics Associate Professor',
                        time: '4 hours ago'
                      },
                      {
                        action: 'Application approved',
                        candidate: 'Dr. Emily Chen',
                        position: 'Physics Assistant Professor',
                        time: '1 day ago'
                      }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-accent/30">
                        <div className="h-8 w-8 rounded-full bg-gradient-primary/10 flex items-center justify-center">
                          <Users className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{activity.action}</p>
                          <p className="text-sm text-muted-foreground">
                            {activity.candidate} - {activity.position}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            {/* Filters */}
            <Card className="shadow-soft">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search applications..."
                        className="pl-9"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="mr-2 h-4 w-4" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Calendar className="mr-2 h-4 w-4" />
                      Date Range
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Applications List */}
            <div className="grid gap-4">
              {applications.map((application) => (
                <Card key={application.id} className="shadow-soft hover:shadow-medium transition-all duration-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={application.avatar} />
                          <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                            {application.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-lg">{application.name}</h3>
                            <Badge variant={getStatusColor(application.status)}>
                              {getStatusIcon(application.status)}
                              <span className="ml-1 capitalize">{application.status}</span>
                            </Badge>
                          </div>
                          <p className="text-primary font-medium mb-1">{application.position}</p>
                          <p className="text-sm text-muted-foreground mb-2">{application.department}</p>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Experience:</span>
                              <p className="font-medium">{application.experience}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Education:</span>
                              <p className="font-medium">{application.education}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Applied:</span>
                              <p className="font-medium">{new Date(application.appliedDate).toLocaleDateString()}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-medium">{application.rating}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <div
                                key={i}
                                className={`h-3 w-3 rounded-full ${
                                  i < application.rating ? 'bg-yellow-400' : 'bg-gray-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleViewDetails(application.id.toString())}>
                            <Eye className="mr-1 h-3 w-3" />
                            View
                          </Button>
                          <Button size="sm" onClick={() => openInterviewModal({ id: application.id, name: application.name, position: application.position })}>
                            <MessageSquare className="mr-1 h-3 w-3" />
                            Interview
                          </Button>
                          {application.status === 'approved' && (
                            <Button size="sm" variant="outline" onClick={() => handleGenerateOffer(application.name, application.position)}>
                              <Download className="mr-1 h-3 w-3" />
                              Offer Letter
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="positions" className="space-y-6">
            <div className="grid gap-4">
              {openPositions.map((position) => (
                <Card key={position.id} className="shadow-soft">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-semibold">{position.title}</h3>
                          <Badge variant="outline">{position.type}</Badge>
                        </div>
                        <p className="text-primary font-medium mb-2">{position.department}</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Level:</span>
                            <p className="font-medium">{position.level}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Applications:</span>
                            <p className="font-medium">{position.applications}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Deadline:</span>
                            <p className="font-medium">{new Date(position.deadline).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="mr-1 h-3 w-3" />
                          View Details
                        </Button>
                        <Button size="sm">
                          <Users className="mr-1 h-3 w-3" />
                          View Applications
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
      {/* Interview Modal */}
      <Dialog open={isInterviewOpen} onOpenChange={setIsInterviewOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
            <DialogDescription>
              {selectedApplicant ? `Schedule interview for ${selectedApplicant.name} (${selectedApplicant.position})` : 'Select an applicant'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleScheduleInterview} className="grid gap-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Date</label>
                <Input name="date" type="date" />
              </div>
              <div>
                <label className="text-sm font-medium">Time</label>
                <Input name="time" type="time" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Mode</label>
              <select name="mode" className="mt-1 w-full rounded-md border bg-background p-2">
                <option value="in-person">In Person</option>
                <option value="online">Online</option>
                <option value="phone">Phone</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsInterviewOpen(false)}>Cancel</Button>
              <Button type="submit">Schedule</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      {/* Faculty Modal */}
      <FacultyModal 
        isOpen={isFacultyModalOpen} 
        onClose={() => setIsFacultyModalOpen(false)} 
      />
    </div>
  );
}
