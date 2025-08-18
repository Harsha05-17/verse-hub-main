import { useState } from 'react';
import { 
  TrendingUp, 
  Award, 
  Target,
  FileText,
  Download,
  Star,
  Calendar,
  BarChart3,
  PieChart,
  Users,
  BookOpen,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { StatsCard } from '@/components/ui/stats-card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadMockFile } from '@/utils/fileUtils';

export default function Performance() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [evaluationData, setEvaluationData] = useState({
    teachingQuality: '',
    researchContribution: '',
    serviceCommitment: '',
    goals: '',
    improvements: ''
  });

  const { addNotification } = useStore();
  const { toast } = useToast();

  const stats = [
    {
      title: 'Overall Rating',
      value: '4.8/5.0',
      icon: <Star className="h-5 w-5" />,
      description: 'Performance score',
      trend: { value: 8.5, isPositive: true },
      variant: 'primary' as const
    },
    {
      title: 'Goals Achieved',
      value: '15/18',
      icon: <Target className="h-5 w-5" />,
      description: 'This year',
      trend: { value: 12.5, isPositive: true },
      variant: 'success' as const
    },
    {
      title: 'Publications',
      value: 8,
      icon: <BookOpen className="h-5 w-5" />,
      description: 'This year',
      trend: { value: 25.0, isPositive: true },
      variant: 'default' as const
    },
    {
      title: 'Student Rating',
      value: '4.7/5.0',
      icon: <Users className="h-5 w-5" />,
      description: 'Teaching score',
      trend: { value: 5.2, isPositive: true },
      variant: 'primary' as const
    }
  ];

  const handleSubmitEvaluation = () => {
    if (!evaluationData.teachingQuality || !evaluationData.researchContribution) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Evaluation Submitted",
      description: "Your self-evaluation has been submitted successfully",
      variant: "default"
    });

    setEvaluationData({
      teachingQuality: '',
      researchContribution: '',
      serviceCommitment: '',
      goals: '',
      improvements: ''
    });
  };

  const handleDownloadReport = () => {
    downloadMockFile('performance-report.pdf', 'Performance Report - Faculty Evaluation');
    toast({
      title: "Report Downloaded",
      description: "Performance report has been downloaded",
      variant: "default"
    });
  };

  const handleDownloadSalarySlip = () => {
    downloadMockFile('salary-slip.pdf', 'Salary Slip - November 2024');
    toast({
      title: "Salary Slip Downloaded",
      description: "Salary slip has been downloaded",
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
              Performance Dashboard
            </h1>
            <p className="text-lg opacity-90 mb-6">
              Track your academic performance and career progression
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm" onClick={handleDownloadReport}>
                <Download className="mr-2 h-4 w-4" />
                Download Report
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" onClick={handleDownloadSalarySlip}>
                <FileText className="mr-2 h-4 w-4" />
                Salary Slip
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
              <TrendingUp className="h-5 w-5 text-primary" />
              Performance Management
            </CardTitle>
            <CardDescription>
              Comprehensive performance tracking and evaluation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="evaluation">Self Evaluation</TabsTrigger>
                <TabsTrigger value="goals">Goals</TabsTrigger>
                <TabsTrigger value="recognition">Recognition</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-6">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Performance Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Teaching Excellence</span>
                              <span>4.8/5.0</span>
                            </div>
                            <Progress value={96} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Research Output</span>
                              <span>4.6/5.0</span>
                            </div>
                            <Progress value={92} className="h-2" />
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Service Contribution</span>
                              <span>4.2/5.0</span>
                            </div>
                            <Progress value={84} className="h-2" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Promotion Status</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500 dark:bg-green-950">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <span className="font-medium text-green-700 dark:text-green-300">Eligible for Promotion</span>
                            </div>
                            <p className="text-sm text-green-600 dark:text-green-400">
                              You meet all requirements for promotion to Associate Professor
                            </p>
                          </div>
                          
                          <div className="space-y-2">
                            <h4 className="font-medium">Requirements Met:</h4>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span>5+ years of experience</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span>15+ research publications</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span>Teaching rating ≥ 4.5</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Performance Chart</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 flex items-center justify-center text-muted-foreground">
                        <div className="text-center">
                          <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>Performance trends chart would be displayed here</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Self Evaluation Tab */}
              <TabsContent value="evaluation" className="mt-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Annual Self-Evaluation</CardTitle>
                      <CardDescription>Complete your annual performance evaluation</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="teaching">Teaching Quality & Innovation</Label>
                        <Textarea 
                          id="teaching" 
                          placeholder="Describe your teaching methods, innovations, and student engagement strategies..."
                          value={evaluationData.teachingQuality}
                          onChange={(e) => setEvaluationData({...evaluationData, teachingQuality: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="research">Research Contribution</Label>
                        <Textarea 
                          id="research" 
                          placeholder="Highlight your research achievements, publications, and ongoing projects..."
                          value={evaluationData.researchContribution}
                          onChange={(e) => setEvaluationData({...evaluationData, researchContribution: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service">Service & Leadership</Label>
                        <Textarea 
                          id="service" 
                          placeholder="Detail your service contributions to the institution and academic community..."
                          value={evaluationData.serviceCommitment}
                          onChange={(e) => setEvaluationData({...evaluationData, serviceCommitment: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="goals">Goals for Next Year</Label>
                        <Textarea 
                          id="goals" 
                          placeholder="Outline your professional goals and development plans..."
                          value={evaluationData.goals}
                          onChange={(e) => setEvaluationData({...evaluationData, goals: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="improvements">Areas for Improvement</Label>
                        <Textarea 
                          id="improvements" 
                          placeholder="Identify areas where you'd like to grow and improve..."
                          value={evaluationData.improvements}
                          onChange={(e) => setEvaluationData({...evaluationData, improvements: e.target.value})}
                        />
                      </div>

                      <Button onClick={handleSubmitEvaluation} className="w-full">
                        Submit Self-Evaluation
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Goals Tab */}
              <TabsContent value="goals" className="mt-6">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Professional Goals</h3>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Goal
                    </Button>
                  </div>
                  
                  <div className="text-center py-12 text-muted-foreground">
                    <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No goals set for this period.</p>
                    <p className="text-sm">Set professional goals to track your development.</p>
                  </div>
                </div>
              </TabsContent>

              {/* Recognition Tab */}
              <TabsContent value="recognition" className="mt-6">
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold">Awards & Recognition</h3>
                  
                  <div className="text-center py-12 text-muted-foreground">
                    <Award className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No awards or recognition recorded.</p>
                    <p className="text-sm">Your achievements and recognition will appear here.</p>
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