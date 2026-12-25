import { useState } from 'react';
import { 
  BookOpen, 
  Upload, 
  Download, 
  Plus,
  Calendar,
  Award,
  Users,
  TrendingUp,
  FileText,
  ExternalLink,
  Star,
  Clock,
  Search,
  Filter,
  Lightbulb
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { StatsCard } from '@/components/ui/stats-card';
import { Separator } from '@/components/ui/separator';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadCSV, downloadMockFile, handleFileUpload } from '@/utils/fileUtils';

export default function Research() {
  const [selectedTab, setSelectedTab] = useState('publications');
  const [searchTerm, setSearchTerm] = useState('');
  const [newPublication, setNewPublication] = useState({
    title: '',
    journal: '',
    doi: '',
    year: new Date().getFullYear(),
    authors: '',
    status: 'draft'
  });

  const { publications, addPublication, updatePublication, addNotification } = useStore();
  const { toast } = useToast();

  const stats = [
    {
      title: 'Publications',
      value: 127,
      icon: <BookOpen className="h-5 w-5" />,
      description: 'Total published',
      trend: { value: 12.5, isPositive: true },
      variant: 'primary' as const
    },
    {
      title: 'Citations',
      value: 2847,
      icon: <Star className="h-5 w-5" />,
      description: 'Total citations',
      trend: { value: 18.3, isPositive: true },
      variant: 'success' as const
    },
    {
      title: 'Active Projects',
      value: 15,
      icon: <Users className="h-5 w-5" />,
      description: 'Ongoing research',
      trend: { value: 25.0, isPositive: true },
      variant: 'default' as const
    },
    {
      title: 'H-Index',
      value: 34,
      icon: <TrendingUp className="h-5 w-5" />,
      description: 'Research impact',
      trend: { value: 5.9, isPositive: true },
      variant: 'primary' as const
    }
  ];

  const researchProjects = [
    {
      id: 1,
      title: 'AI-Powered Educational Assessment',
      status: 'active',
      progress: 75,
      startDate: '2024-01-15',
      endDate: '2024-12-15',
      funding: '$150,000',
      collaborators: ['Dr. Smith', 'Prof. Johnson'],
      publications: 3
    },
    {
      id: 2,
      title: 'Machine Learning in Healthcare',
      status: 'active',
      progress: 60,
      startDate: '2024-03-01',
      endDate: '2025-02-28',
      funding: '$200,000',
      collaborators: ['Dr. Garcia', 'Dr. Liu'],
      publications: 2
    }
  ];

  const fdpOpportunities = [
    {
      id: 1,
      title: 'Advanced Machine Learning Workshop',
      organizer: 'MIT',
      duration: '5 days',
      mode: 'hybrid',
      deadline: '2024-12-15',
      fee: '$500',
      category: 'technical'
    },
    {
      id: 2,
      title: 'Leadership in Academic Excellence',
      organizer: 'Harvard',
      duration: '3 days',
      mode: 'online',
      deadline: '2024-12-30',
      fee: '$300',
      category: 'leadership'
    }
  ];

  const handleAddPublication = () => {
    if (!newPublication.title || !newPublication.journal) {
      toast({
        title: "Validation Error",
        description: "Please fill in title and journal fields",
        variant: "destructive"
      });
      return;
    }

    addPublication({
      title: newPublication.title,
      journal: newPublication.journal,
      doi: newPublication.doi || `10.1000/${Math.floor(Math.random() * 1000)}`,
      year: newPublication.year,
      authors: newPublication.authors.split(',').map(a => a.trim()),
      status: newPublication.status as 'draft' | 'under-review' | 'accepted' | 'published',
      citations: 0
    });

    setNewPublication({
      title: '',
      journal: '',
      doi: '',
      year: new Date().getFullYear(),
      authors: '',
      status: 'draft'
    });

    toast({
      title: "Publication Added",
      description: "New publication has been added successfully",
      variant: "default"
    });
  };

  const handleUploadFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        await handleFileUpload(file);
        toast({
          title: "File Uploaded",
          description: `${file.name} has been uploaded successfully`,
          variant: "default"
        });
      } catch (error) {
        toast({
          title: "Upload Failed",
          description: "Failed to upload file",
          variant: "destructive"
        });
      }
    }
  };

  const handleExportData = () => {
    downloadCSV(publications, 'research-publications');
    toast({
      title: "Data Exported",
      description: "Research data has been exported as CSV",
      variant: "default"
    });
  };

  const handleApplyFDP = (fdpId: number) => {
    toast({
      title: "Application Submitted",
      description: "Your FDP application has been submitted successfully",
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
              Research Management
            </h1>
            <p className="text-lg opacity-90 mb-6">
              Manage publications, projects, and professional development
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm" onClick={handleAddPublication}>
                <Plus className="mr-2 h-4 w-4" />
                Add Publication
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" asChild>
                <label>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Research
                  <input type="file" className="hidden" onChange={handleUploadFile} />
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
              Research Dashboard
            </CardTitle>
            <CardDescription>
              Comprehensive research and development management
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="publications">Publications</TabsTrigger>
                <TabsTrigger value="projects">Projects</TabsTrigger>
                <TabsTrigger value="fdp">FDP</TabsTrigger>
                <TabsTrigger value="collaborations">Collaborations</TabsTrigger>
                <TabsTrigger value="upload">Upload</TabsTrigger>
              </TabsList>

              {/* Publications Tab */}
              <TabsContent value="publications" className="mt-6">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Publications</h3>
                    <Button onClick={handleExportData}>
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                  </div>
                  
                  <div className="grid gap-4">
                    {publications.map((pub) => (
                      <Card key={pub.id}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-lg">{pub.title}</h4>
                            <Badge variant={pub.status === 'published' ? 'default' : 'secondary'}>
                              {pub.status}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground mb-2">{pub.journal} • {pub.year}</p>
                          <p className="text-sm text-muted-foreground mb-3">
                            Authors: {pub.authors.join(', ')}
                          </p>
                          <div className="flex justify-between items-center">
                            <div className="text-sm text-muted-foreground">
                              Citations: {pub.citations} • DOI: {pub.doi}
                            </div>
                            <Button variant="outline" size="sm">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Projects Tab */}
              <TabsContent value="projects" className="mt-6">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Active Projects</h3>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      New Project
                    </Button>
                  </div>
                  
                  <div className="grid gap-6">
                    {researchProjects.map((project) => (
                      <Card key={project.id}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="font-semibold text-lg">{project.title}</h4>
                              <p className="text-muted-foreground">
                                {project.startDate} - {project.endDate}
                              </p>
                            </div>
                            <Badge variant={project.status === 'active' ? 'default' : 'secondary'}>
                              {project.status}
                            </Badge>
                          </div>
                          
                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span>Progress</span>
                              <span>{project.progress}%</span>
                            </div>
                            <Progress value={project.progress} className="h-2" />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <strong>Funding:</strong> {project.funding}
                            </div>
                            <div>
                              <strong>Publications:</strong> {project.publications}
                            </div>
                            <div className="col-span-2">
                              <strong>Collaborators:</strong> {project.collaborators.join(', ')}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* FDP Tab */}
              <TabsContent value="fdp" className="mt-6">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Faculty Development Programs</h3>
                    <Button>
                      <Search className="mr-2 h-4 w-4" />
                      Find More
                    </Button>
                  </div>
                  
                  <div className="grid gap-4">
                    {fdpOpportunities.map((fdp) => (
                      <Card key={fdp.id}>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-lg">{fdp.title}</h4>
                            <Badge variant="outline">{fdp.category}</Badge>
                          </div>
                          <p className="text-muted-foreground mb-3">
                            {fdp.organizer} • {fdp.duration} • {fdp.mode}
                          </p>
                          <div className="flex justify-between items-center">
                            <div className="text-sm">
                              <span className="text-muted-foreground">Fee: </span>
                              <span className="font-medium">{fdp.fee}</span>
                              <span className="text-muted-foreground ml-4">Deadline: </span>
                              <span className="font-medium">{fdp.deadline}</span>
                            </div>
                            <Button onClick={() => handleApplyFDP(fdp.id)}>
                              Apply Now
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Collaborations Tab */}
              <TabsContent value="collaborations" className="mt-6">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Research Collaborations</h3>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      New Collaboration
                    </Button>
                  </div>
                  
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No active collaborations found.</p>
                    <p className="text-sm">Start by reaching out to potential collaborators.</p>
                  </div>
                </div>
              </TabsContent>

              {/* Upload Tab */}
              <TabsContent value="upload" className="mt-6">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold">Upload Research Work</h3>
                  
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input 
                          id="title" 
                          placeholder="Publication title"
                          value={newPublication.title}
                          onChange={(e) => setNewPublication({...newPublication, title: e.target.value})}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="journal">Journal/Conference</Label>
                          <Input 
                            id="journal" 
                            placeholder="Publication venue"
                            value={newPublication.journal}
                            onChange={(e) => setNewPublication({...newPublication, journal: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="year">Year</Label>
                          <Input 
                            id="year" 
                            type="number" 
                            placeholder="2024"
                            value={newPublication.year}
                            onChange={(e) => setNewPublication({...newPublication, year: parseInt(e.target.value)})}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="authors">Authors (comma separated)</Label>
                        <Input 
                          id="authors" 
                          placeholder="Dr. John Doe, Prof. Jane Smith"
                          value={newPublication.authors}
                          onChange={(e) => setNewPublication({...newPublication, authors: e.target.value})}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="doi">DOI (optional)</Label>
                        <Input 
                          id="doi" 
                          placeholder="10.1000/example"
                          value={newPublication.doi}
                          onChange={(e) => setNewPublication({...newPublication, doi: e.target.value})}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
                        <Select value={newPublication.status} onValueChange={(value) => setNewPublication({...newPublication, status: value})}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="under-review">Under Review</SelectItem>
                            <SelectItem value="accepted">Accepted</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <Button onClick={handleAddPublication} className="w-full">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Publication
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}