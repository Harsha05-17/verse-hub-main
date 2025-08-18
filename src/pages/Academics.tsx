import { useState } from 'react';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  Users, 
  FileText,
  Upload,
  Download,
  Plus,
  Search,
  Filter,
  Star,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { StatsCard } from '@/components/ui/stats-card';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadCSV, downloadMockFile, handleFileUpload } from '@/utils/fileUtils';

export default function Academics() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('courses');
  const [newSubject, setNewSubject] = useState({
    code: '',
    name: '',
    credits: '',
    description: '',
    isCore: false
  });
  
  const { courses, subjects, addCourse, addSubject, updateCourse, updateSubject, addNotification } = useStore();
  const { toast } = useToast();
  
  const stats = [
    {
      title: 'Active Courses',
      value: 24,
      icon: <BookOpen className="h-5 w-5" />,
      description: 'This semester',
      trend: { value: 8.3, isPositive: true },
      variant: 'primary' as const
    },
    {
      title: 'Total Students',
      value: 1247,
      icon: <Users className="h-5 w-5" />,
      description: 'Enrolled',
      trend: { value: 12.5, isPositive: true },
      variant: 'success' as const
    },
    {
      title: 'Avg. Rating',
      value: '4.7/5.0',
      icon: <Star className="h-5 w-5" />,
      description: 'Course feedback',
      trend: { value: 0.2, isPositive: true },
      variant: 'default' as const
    },
    {
      title: 'Completion Rate',
      value: '94%',
      icon: <CheckCircle className="h-5 w-5" />,
      description: 'Pass rate',
      trend: { value: 3.1, isPositive: true },
      variant: 'primary' as const
    }
  ];

  // Mock display data with additional properties for UI
  const displayCourses = [
    { 
      id: 'CS101', 
      name: 'Introduction to Computer Science', 
      students: 45, 
      schedule: 'Mon, Wed, Fri 10:00 AM',
      semester: 'Fall 2024',
      status: 'active'
    },
    { 
      id: 'CS201', 
      name: 'Data Structures & Algorithms', 
      students: 38, 
      schedule: 'Tue, Thu 2:00 PM',
      semester: 'Fall 2024',
      status: 'active'
    },
    { 
      id: 'CS301', 
      name: 'Database Management Systems', 
      students: 32, 
      schedule: 'Mon, Wed 1:00 PM',
      semester: 'Fall 2024',
      status: 'active'
    },
    { 
      id: 'CS401', 
      name: 'Machine Learning Fundamentals', 
      students: 28, 
      schedule: 'Tue, Thu 11:00 AM',
      semester: 'Fall 2024',
      status: 'planning'
    }
  ];

  const timetable = [
    { time: '9:00 AM', mon: 'CS101', tue: '', wed: 'CS101', thu: '', fri: 'CS101' },
    { time: '10:00 AM', mon: '', tue: 'Office Hours', wed: '', thu: 'Office Hours', fri: '' },
    { time: '11:00 AM', mon: '', tue: 'CS401', wed: '', thu: 'CS401', fri: '' },
    { time: '1:00 PM', mon: 'CS301', tue: '', wed: 'CS301', thu: '', fri: 'Faculty Meeting' },
    { time: '2:00 PM', mon: '', tue: 'CS201', wed: '', thu: 'CS201', fri: '' },
    { time: '3:00 PM', mon: 'Research', tue: 'Research', wed: 'Research', thu: 'Research', fri: 'Research' }
  ];

  const notices = [
    {
      title: 'Semester End Examinations',
      description: 'Final examinations will be conducted from December 15-25, 2024. All faculty must submit question papers by December 1st.',
      date: '2024-11-20',
      priority: 'high'
    },
    {
      title: 'New Course Approval',
      description: 'The Academic Council has approved 3 new elective courses for the next semester. Details available in the portal.',
      date: '2024-11-18',
      priority: 'medium'
    },
    {
      title: 'Academic Calendar Update',
      description: 'Spring 2025 semester will begin on January 15, 2025. Registration opens December 1st.',
      date: '2024-11-15',
      priority: 'low'
    }
  ];

  const handleAddCourse = () => {
    const newCourse = {
      name: 'New Course',
      code: `CS${Math.floor(Math.random() * 900) + 100}`,
      department: 'Computer Science',
      credits: 3,
      faculty: 'Dr. Sarah Chen',
      semester: 'Fall 2024'
    };
    addCourse(newCourse);
    toast({
      title: "Course Added",
      description: "New course has been created successfully",
      variant: "default"
    });
  };

  const handleUploadMaterials = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        await handleFileUpload(file);
        toast({
          title: "Materials Uploaded",
          description: `${file.name} has been uploaded successfully`,
          variant: "default"
        });
      } catch (error) {
        toast({
          title: "Upload Failed",
          description: "Failed to upload materials",
          variant: "destructive"
        });
      }
    }
  };

  const handleAddSubject = () => {
    if (!newSubject.code || !newSubject.name) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    addSubject({
      name: newSubject.name,
      code: newSubject.code,
      courseId: '1',
      credits: parseInt(newSubject.credits) || 3,
      type: newSubject.isCore ? 'theory' : 'practical'
    });

    setNewSubject({
      code: '',
      name: '',
      credits: '',
      description: '',
      isCore: false
    });

    toast({
      title: "Subject Added",
      description: "New subject has been created successfully",
      variant: "default"
    });
  };

  const handleExportSchedule = () => {
    downloadCSV(timetable, 'timetable-schedule');
    toast({
      title: "Schedule Exported",
      description: "Timetable has been exported as CSV",
      variant: "default"
    });
  };

  const handleSyncCalendar = () => {
    toast({
      title: "Calendar Synced",
      description: "Schedule has been synced with your calendar",
      variant: "default"
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-hero border-b">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative container py-12">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl font-bold mb-4">
              Academic Management
            </h1>
            <p className="text-lg opacity-90 mb-6">
              Manage courses, schedules, and academic resources efficiently
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm" onClick={handleAddCourse}>
                <Plus className="mr-2 h-4 w-4" />
                New Course
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" asChild>
                <label>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Materials
                  <input type="file" className="hidden" onChange={handleUploadMaterials} />
                </label>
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

        {/* Main Content Tabs */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Academic Management
            </CardTitle>
            <CardDescription>
              Comprehensive course and schedule management system
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="courses" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="subjects">Subjects</TabsTrigger>
                <TabsTrigger value="timetable">Timetable</TabsTrigger>
                <TabsTrigger value="notices">Notices</TabsTrigger>
              </TabsList>

              {/* Courses Tab */}
              <TabsContent value="courses" className="mt-6">
                <div className="space-y-6">
                  {/* Course Management Header */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-between">
                    <div className="flex gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input 
                          placeholder="Search courses..." 
                          className="pl-10 w-64" 
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                      </div>
                      <Button variant="outline" size="icon">
                        <Filter className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button onClick={handleAddCourse}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Course
                    </Button>
                  </div>

                  {/* Courses Table */}
                  <Card>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Course ID</TableHead>
                          <TableHead>Course Name</TableHead>
                          <TableHead>Students</TableHead>
                          <TableHead>Schedule</TableHead>
                          <TableHead>Semester</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {displayCourses.map((course) => (
                          <TableRow key={course.id}>
                            <TableCell className="font-medium">{course.id}</TableCell>
                            <TableCell>{course.name}</TableCell>
                            <TableCell>{course.students}</TableCell>
                            <TableCell className="text-sm text-muted-foreground">{course.schedule}</TableCell>
                            <TableCell>{course.semester}</TableCell>
                            <TableCell>
                              <Badge variant={course.status === 'active' ? 'default' : 'secondary'}>
                                {course.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-2">
                                <Button size="sm" variant="outline">Edit</Button>
                                <Button size="sm" variant="outline">
                                  <FileText className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                </div>
              </TabsContent>

              {/* Subjects Tab */}
              <TabsContent value="subjects" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Add Subject Form */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Add New Subject</CardTitle>
                      <CardDescription>Create a new subject for the curriculum</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="subject-code">Subject Code</Label>
                        <Input 
                          id="subject-code" 
                          placeholder="e.g., CS301" 
                          value={newSubject.code}
                          onChange={(e) => setNewSubject({...newSubject, code: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject-name">Subject Name</Label>
                        <Input 
                          id="subject-name" 
                          placeholder="e.g., Database Management" 
                          value={newSubject.name}
                          onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="credits">Credits</Label>
                        <Select value={newSubject.credits} onValueChange={(value) => setNewSubject({...newSubject, credits: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select credits" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 Credit</SelectItem>
                            <SelectItem value="2">2 Credits</SelectItem>
                            <SelectItem value="3">3 Credits</SelectItem>
                            <SelectItem value="4">4 Credits</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea 
                          id="description" 
                          placeholder="Subject description..." 
                          value={newSubject.description}
                          onChange={(e) => setNewSubject({...newSubject, description: e.target.value})}
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="is-core" 
                          checked={newSubject.isCore}
                          onCheckedChange={(checked) => setNewSubject({...newSubject, isCore: !!checked})}
                        />
                        <Label htmlFor="is-core">Core Subject</Label>
                      </div>
                      <Button className="w-full" onClick={handleAddSubject}>Create Subject</Button>
                    </CardContent>
                  </Card>

                  {/* Subject List */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Current Subjects</CardTitle>
                      <CardDescription>Manage existing subjects</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { code: 'CS101', name: 'Programming Fundamentals', credits: 3, type: 'Core' },
                          { code: 'CS201', name: 'Data Structures', credits: 4, type: 'Core' },
                          { code: 'CS301', name: 'Database Systems', credits: 3, type: 'Core' },
                          { code: 'CS401', name: 'Machine Learning', credits: 3, type: 'Elective' }
                        ].map((subject, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <div className="font-medium">{subject.code}</div>
                              <div className="text-sm text-muted-foreground">{subject.name}</div>
                              <div className="flex gap-2 mt-1">
                                <Badge variant="outline">{subject.credits} Credits</Badge>
                                <Badge variant={subject.type === 'Core' ? 'default' : 'secondary'}>
                                  {subject.type}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">Edit</Button>
                              <Button size="sm" variant="outline">
                                <Upload className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Timetable Tab */}
              <TabsContent value="timetable" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Weekly Timetable</CardTitle>
                    <CardDescription>Your teaching schedule for Fall 2024</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left p-3 font-medium">Time</th>
                            <th className="text-left p-3 font-medium">Monday</th>
                            <th className="text-left p-3 font-medium">Tuesday</th>
                            <th className="text-left p-3 font-medium">Wednesday</th>
                            <th className="text-left p-3 font-medium">Thursday</th>
                            <th className="text-left p-3 font-medium">Friday</th>
                          </tr>
                        </thead>
                        <tbody>
                          {timetable.map((row, index) => (
                            <tr key={index} className="border-b hover:bg-accent/30">
                              <td className="p-3 font-medium text-sm">{row.time}</td>
                              <td className="p-3">
                                {row.mon && (
                                  <div className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">
                                    {row.mon}
                                  </div>
                                )}
                              </td>
                              <td className="p-3">
                                {row.tue && (
                                  <div className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-medium dark:bg-green-900 dark:text-green-300">
                                    {row.tue}
                                  </div>
                                )}
                              </td>
                              <td className="p-3">
                                {row.wed && (
                                  <div className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">
                                    {row.wed}
                                  </div>
                                )}
                              </td>
                              <td className="p-3">
                                {row.thu && (
                                  <div className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-medium dark:bg-blue-900 dark:text-blue-300">
                                    {row.thu}
                                  </div>
                                )}
                              </td>
                              <td className="p-3">
                                {row.fri && (
                                  <div className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-sm font-medium dark:bg-purple-900 dark:text-purple-300">
                                    {row.fri}
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-6 flex gap-4">
                      <Button variant="outline" onClick={handleExportSchedule}>
                        <Download className="mr-2 h-4 w-4" />
                        Export Schedule
                      </Button>
                      <Button variant="outline" onClick={handleSyncCalendar}>
                        <Calendar className="mr-2 h-4 w-4" />
                        Sync Calendar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notices Tab */}
              <TabsContent value="notices" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Academic Notices</CardTitle>
                    <CardDescription>Important announcements and updates</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {notices.map((notice, index) => (
                        <AccordionItem key={index} value={`notice-${index}`}>
                          <AccordionTrigger className="hover:no-underline">
                            <div className="flex items-center justify-between w-full mr-4">
                              <div className="flex items-center gap-3">
                                <div className="text-left">
                                  <div className="font-medium">{notice.title}</div>
                                  <div className="text-sm text-muted-foreground">{notice.date}</div>
                                </div>
                              </div>
                              <Badge 
                                variant={
                                  notice.priority === 'high' ? 'destructive' : 
                                  notice.priority === 'medium' ? 'default' : 'secondary'
                                }
                              >
                                {notice.priority}
                              </Badge>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="pt-2 pb-4 text-muted-foreground">
                              {notice.description}
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <FileText className="mr-2 h-4 w-4" />
                                View Details
                              </Button>
                              <Button size="sm" variant="outline">
                                <Download className="mr-2 h-4 w-4" />
                                Download
                              </Button>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}