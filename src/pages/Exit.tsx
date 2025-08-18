import { useState } from 'react';
import { 
  UserX, 
  FileText, 
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Upload,
  Users,
  Calendar,
  Award,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Plus,
  Search
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StatsCard } from '@/components/ui/stats-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadMockFile } from '@/utils/fileUtils';

export default function Exit() {
  const [selectedTab, setSelectedTab] = useState('request');
  const [exitData, setExitData] = useState({
    reason: '',
    lastWorkingDay: '',
    feedback: ''
  });

  const { addNotification } = useStore();
  const { toast } = useToast();

  const stats = [
    {
      title: 'Exit Requests',
      value: 24,
      icon: <UserX className="h-5 w-5" />,
      description: 'This year',
      trend: { value: 8.3, isPositive: false },
      variant: 'default' as const
    },
    {
      title: 'Alumni Network',
      value: 1247,
      icon: <Users className="h-5 w-5" />,
      description: 'Total alumni',
      trend: { value: 12.5, isPositive: true },
      variant: 'success' as const
    },
    {
      title: 'Pending Clearances',
      value: 5,
      icon: <Clock className="h-5 w-5" />,
      description: 'Awaiting approval',
      trend: { value: 2.1, isPositive: false },
      variant: 'warning' as const
    },
    {
      title: 'Success Rate',
      value: '94%',
      icon: <CheckCircle className="h-5 w-5" />,
      description: 'Smooth transitions',
      trend: { value: 3.2, isPositive: true },
      variant: 'primary' as const
    }
  ];

  const handleSubmitExitRequest = () => {
    if (!exitData.reason || !exitData.lastWorkingDay) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Exit Request Submitted",
      description: "Your exit request has been submitted for processing",
      variant: "default"
    });

    setExitData({
      reason: '',
      lastWorkingDay: '',
      feedback: ''
    });
  };

  const handleDownloadRelievingLetter = () => {
    downloadMockFile('relieving-letter.pdf', 'Relieving Letter - Dr. Sarah Chen');
    toast({
      title: "Document Downloaded",
      description: "Relieving letter has been downloaded",
      variant: "default"
    });
  };

  const handleDownloadNoDues = () => {
    downloadMockFile('no-dues-certificate.pdf', 'No Dues Certificate - Dr. Sarah Chen');
    toast({
      title: "Certificate Downloaded",
      description: "No dues certificate has been downloaded",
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
              Exit Management
            </h1>
            <p className="text-lg opacity-90 mb-6">
              Manage exit procedures and stay connected with our alumni network
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm" onClick={handleDownloadRelievingLetter}>
                <Download className="mr-2 h-4 w-4" />
                Relieving Letter
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" onClick={handleDownloadNoDues}>
                <FileText className="mr-2 h-4 w-4" />
                No Dues Certificate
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
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserX className="h-5 w-5 text-primary" />
              Exit Management
            </CardTitle>
            <CardDescription>
              Handle exit procedures and alumni network management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="request">Exit Request</TabsTrigger>
                <TabsTrigger value="checklist">Checklist</TabsTrigger>
                <TabsTrigger value="alumni">Alumni</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              {/* Exit Request Tab */}
              <TabsContent value="request" className="mt-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Submit Exit Request</CardTitle>
                      <CardDescription>Complete the exit request form to begin the process</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="reason">Reason for Leaving</Label>
                        <Select value={exitData.reason} onValueChange={(value) => setExitData({...exitData, reason: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select reason" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="career-opportunity">Better Career Opportunity</SelectItem>
                            <SelectItem value="relocation">Relocation</SelectItem>
                            <SelectItem value="personal">Personal Reasons</SelectItem>
                            <SelectItem value="retirement">Retirement</SelectItem>
                            <SelectItem value="higher-studies">Higher Studies</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="last-day">Last Working Day</Label>
                        <Input 
                          id="last-day" 
                          type="date" 
                          value={exitData.lastWorkingDay}
                          onChange={(e) => setExitData({...exitData, lastWorkingDay: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="feedback">Feedback (Optional)</Label>
                        <Textarea 
                          id="feedback" 
                          placeholder="Share your experience and suggestions..."
                          value={exitData.feedback}
                          onChange={(e) => setExitData({...exitData, feedback: e.target.value})}
                        />
                      </div>

                      <Button onClick={handleSubmitExitRequest} className="w-full">
                        Submit Exit Request
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Checklist Tab */}
              <TabsContent value="checklist" className="mt-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Exit Checklist</CardTitle>
                      <CardDescription>Complete all required tasks for smooth transition</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { task: 'Submit exit application', completed: true },
                          { task: 'Return university equipment', completed: false },
                          { task: 'Handover ongoing projects', completed: false },
                          { task: 'Clear library dues', completed: true },
                          { task: 'Update contact information', completed: false },
                          { task: 'Transfer research data', completed: false },
                          { task: 'Final payroll processing', completed: false },
                          { task: 'Return department keys', completed: false }
                        ].map((item, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                            <Checkbox checked={item.completed} />
                            <span className={item.completed ? 'line-through text-muted-foreground' : ''}>{item.task}</span>
                            {item.completed ? (
                              <Badge variant="default" className="ml-auto">Completed</Badge>
                            ) : (
                              <Badge variant="outline" className="ml-auto">Pending</Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Alumni Tab */}
              <TabsContent value="alumni" className="mt-6">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Alumni Network</h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input placeholder="Search alumni..." className="pl-10 w-64" />
                    </div>
                  </div>
                  
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Alumni profiles will be displayed here.</p>
                    <p className="text-sm">Connect with former colleagues and expand your network.</p>
                  </div>
                </div>
              </TabsContent>

              {/* Documents Tab */}
              <TabsContent value="documents" className="mt-6">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold">Required Documents</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <FileText className="h-8 w-8 text-primary" />
                          <div>
                            <h4 className="font-semibold">Relieving Letter</h4>
                            <p className="text-sm text-muted-foreground">Official release document</p>
                          </div>
                        </div>
                        <Button variant="outline" onClick={handleDownloadRelievingLetter} className="w-full">
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <CheckCircle className="h-8 w-8 text-green-600" />
                          <div>
                            <h4 className="font-semibold">No Dues Certificate</h4>
                            <p className="text-sm text-muted-foreground">Clearance confirmation</p>
                          </div>
                        </div>
                        <Button variant="outline" onClick={handleDownloadNoDues} className="w-full">
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}