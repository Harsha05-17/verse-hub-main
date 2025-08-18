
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
	const [selectedTab, setSelectedTab] = useState('courses');
	const [searchTerm, setSearchTerm] = useState('');
	const [newCourse, setNewCourse] = useState({ name: '', students: '', schedule: '', semester: '', status: 'active' });
	const [newSubject, setNewSubject] = useState({ code: '', name: '', credits: '', description: '', isCore: false });
	const [timetable, setTimetable] = useState([
		{ time: '9:00 AM', mon: 'CS101', tue: '', wed: 'CS101', thu: '', fri: 'CS101' },
		{ time: '10:00 AM', mon: '', tue: 'Office Hours', wed: '', thu: 'Office Hours', fri: '' },
		{ time: '11:00 AM', mon: '', tue: 'CS401', wed: '', thu: 'CS401', fri: '' },
		{ time: '1:00 PM', mon: 'CS301', tue: '', wed: 'CS301', thu: '', fri: 'Faculty Meeting' },
		{ time: '2:00 PM', mon: '', tue: 'CS201', wed: '', thu: 'CS201', fri: '' },
		{ time: '3:00 PM', mon: 'Research', tue: 'Research', wed: 'Research', thu: 'Research', fri: 'Research' }
	]);
	const [notices] = useState([
		{ title: 'Exam Schedule Released', date: '2025-08-10', description: 'Final exam schedule for all departments is now available.', priority: 'high' },
		{ title: 'New Course Added', date: '2025-08-05', description: 'Data Science course is now open for registration.', priority: 'medium' },
		{ title: 'Faculty Meeting', date: '2025-08-03', description: 'Monthly faculty meeting scheduled for next Friday.', priority: 'low' }
	]);
	const { courses, addCourse, addSubject } = useStore();
	const { toast } = useToast();

	const stats = [
		{ title: 'Active Courses', value: 24, icon: <BookOpen className="h-5 w-5" />, description: 'This semester', trend: { value: 4, isPositive: true }, variant: 'primary' as const },
		{ title: 'Total Students', value: 560, icon: <Users className="h-5 w-5" />, description: 'Enrolled', trend: { value: 20, isPositive: true }, variant: 'success' as const },
		{ title: 'Avg. Class Size', value: 23, icon: <Star className="h-5 w-5" />, description: 'Per course', trend: { value: 1, isPositive: false }, variant: 'default' as const },
		{ title: 'Upcoming Exams', value: 5, icon: <Calendar className="h-5 w-5" />, description: 'This month', trend: { value: 2, isPositive: true }, variant: 'warning' as const }
	];

	const handleAddCourse = () => {
		if (!newCourse.name || !newCourse.students || !newCourse.schedule || !newCourse.semester) {
			toast({ title: 'Validation Error', description: 'Please fill in all fields', variant: 'destructive' });
			return;
		}
		 addCourse({
			 ...newCourse,
			 code: '',
			 credits: 0,
			 faculty: '',
			 department: ''
		 });
		setNewCourse({ name: '', students: '', schedule: '', semester: '', status: 'active' });
		toast({ title: 'Course Added', description: 'New course has been created successfully', variant: 'default' });
	};

	const handleAddSubject = () => {
		if (!newSubject.code || !newSubject.name || !newSubject.credits) {
			toast({ title: 'Validation Error', description: 'Please fill in all required fields', variant: 'destructive' });
			return;
		}
		addSubject({ name: newSubject.name, code: newSubject.code, courseId: '1', credits: parseInt(newSubject.credits) || 3, type: newSubject.isCore ? 'theory' : 'practical' });
		setNewSubject({ code: '', name: '', credits: '', description: '', isCore: false });
		toast({ title: 'Subject Added', description: 'New subject has been created successfully', variant: 'default' });
	};


		// Export analytics as CSV
		const handleExportAnalytics = () => {
			const csvRows = [
				'Course,Students,Schedule,Semester,Status',
				...displayCourses.map(c => `${c.name},${c.students},${c.schedule},${c.semester},${c.status}`)
			];
			const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
			const url = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = 'courses-analytics.csv';
			a.click();
			toast({ title: 'Analytics Exported', description: 'Course analytics exported as CSV', variant: 'default' });
		};

		const handleExportSchedule = () => {
			downloadCSV(timetable, 'timetable-schedule');
			toast({ title: 'Schedule Exported', description: 'Timetable has been exported as CSV', variant: 'default' });
		};

	const handleSyncCalendar = () => {
		toast({ title: 'Calendar Synced', description: 'Schedule has been synced with your calendar', variant: 'default' });
	};

	const handleUploadMaterials = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files.length > 0) {
			handleFileUpload(e.target.files[0]);
			toast({ title: 'Materials Uploaded', description: 'Course materials have been uploaded', variant: 'default' });
		}
	};

	// For demo, display static courses
	const displayCourses = [
		{ id: 'CS101', name: 'Programming Fundamentals', students: 60, schedule: 'Mon/Wed/Fri 9-10am', semester: 'Fall', status: 'active' },
		{ id: 'CS201', name: 'Data Structures', students: 55, schedule: 'Tue/Thu 10-11:30am', semester: 'Fall', status: 'active' },
		{ id: 'CS301', name: 'Algorithms', students: 50, schedule: 'Mon/Wed 11-12:30pm', semester: 'Spring', status: 'inactive' },
		{ id: 'CS401', name: 'Operating Systems', students: 45, schedule: 'Tue/Thu 1-2:30pm', semester: 'Spring', status: 'active' }
	];

	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<div className="relative overflow-hidden bg-gradient-hero border-b">
				<div className="absolute inset-0 bg-black/10" />
				<div className="relative container py-12">
					<div className="max-w-4xl mx-auto text-center text-white">
						<h1 className="text-4xl font-bold mb-4">Academic Management</h1>
						<p className="text-lg opacity-90 mb-6">Manage courses, schedules, and academic resources efficiently</p>
						<div className="flex flex-wrap justify-center gap-4">
										<Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm animate-bounce" onClick={handleAddCourse}>
											<Plus className="mr-2 h-4 w-4" />
											New Course
										</Button>
										<Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white animate-pulse" asChild>
											<label>
												<Upload className="mr-2 h-4 w-4" />
												Upload Materials
												<input type="file" className="hidden" onChange={handleUploadMaterials} />
											</label>
										</Button>
										<Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white animate-fade-in" onClick={handleExportAnalytics} aria-label="Export Analytics">
											<Download className="mr-2 h-4 w-4" />
											Export Analytics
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
						<CardDescription>Comprehensive course and schedule management system</CardDescription>
					</CardHeader>
					<CardContent>
						<Tabs defaultValue="courses" value={selectedTab} onValueChange={setSelectedTab} className="w-full">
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
												<Input placeholder="Search courses..." className="pl-9" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
											</div>
											<Button variant="outline" size="sm">
												<Filter className="mr-2 h-4 w-4" />
												Filter
											</Button>
										</div>
										<Button variant="outline" size="sm" onClick={handleExportSchedule}>
											<Download className="mr-2 h-4 w-4" />
											Export Courses
										</Button>
									</div>
									<Table>
										<TableHeader>
											<TableRow>
												<TableHead>ID</TableHead>
												<TableHead>Name</TableHead>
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
														<Badge variant={course.status === 'active' ? 'default' : 'secondary'}>{course.status}</Badge>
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
								</div>
							</TabsContent>

							{/* Subjects Tab */}
							<TabsContent value="subjects" className="mt-6">
								<div className="space-y-6">
									<Card>
										<CardHeader>
											<CardTitle>New Subject</CardTitle>
											<CardDescription>Add a new subject to the curriculum</CardDescription>
										</CardHeader>
										<CardContent className="space-y-4">
											<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
												<div className="space-y-2">
													<Label htmlFor="subject-code">Code</Label>
													<Input id="subject-code" placeholder="e.g., CS101" value={newSubject.code} onChange={e => setNewSubject({ ...newSubject, code: e.target.value })} />
												</div>
												<div className="space-y-2">
													<Label htmlFor="subject-name">Name</Label>
													<Input id="subject-name" placeholder="Subject Name" value={newSubject.name} onChange={e => setNewSubject({ ...newSubject, name: e.target.value })} />
												</div>
												<div className="space-y-2">
													<Label htmlFor="subject-credits">Credits</Label>
													<Input id="subject-credits" placeholder="3" value={newSubject.credits} onChange={e => setNewSubject({ ...newSubject, credits: e.target.value })} />
												</div>
											</div>
											<div className="space-y-2">
												<Label htmlFor="subject-description">Description</Label>
												<Textarea id="subject-description" placeholder="Description" value={newSubject.description} onChange={e => setNewSubject({ ...newSubject, description: e.target.value })} />
											</div>
											<div className="flex items-center space-x-2">
												<Checkbox id="is-core" checked={newSubject.isCore} onCheckedChange={checked => setNewSubject({ ...newSubject, isCore: !!checked })} />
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
													{ code: 'CS201', name: 'Data Structures', credits: 3, type: 'Core' },
													{ code: 'CS301', name: 'Algorithms', credits: 3, type: 'Core' },
													{ code: 'CS401', name: 'Operating Systems', credits: 3, type: 'Core' }
												].map((subject, idx) => (
													<div key={idx} className="flex items-center justify-between p-2 rounded bg-muted">
														<div>
															<div className="font-medium">{subject.code} - {subject.name}</div>
															<div className="text-xs text-muted-foreground">{subject.credits} credits • {subject.type}</div>
														</div>
														<Button size="sm" variant="outline">Edit</Button>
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
										<CardTitle>Timetable</CardTitle>
										<CardDescription>Weekly academic schedule</CardDescription>
									</CardHeader>
									<CardContent>
										<div className="overflow-x-auto">
											<table className="min-w-full border text-sm">
												<thead>
													<tr>
														<th className="p-3">Time</th>
														<th className="p-3">Mon</th>
														<th className="p-3">Tue</th>
														<th className="p-3">Wed</th>
														<th className="p-3">Thu</th>
														<th className="p-3">Fri</th>
													</tr>
												</thead>
												<tbody>
													{timetable.map((row, idx) => (
														<tr key={idx}>
															<td className="p-3 font-medium">{row.time}</td>
															<td className="p-3">{row.mon && (<div className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">{row.mon}</div>)}</td>
															<td className="p-3">{row.tue && (<div className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-medium dark:bg-green-900 dark:text-green-300">{row.tue}</div>)}</td>
															<td className="p-3">{row.wed && (<div className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">{row.wed}</div>)}</td>
															<td className="p-3">{row.thu && (<div className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-medium dark:bg-blue-900 dark:text-blue-300">{row.thu}</div>)}</td>
															<td className="p-3">{row.fri && (<div className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-sm font-medium dark:bg-purple-900 dark:text-purple-300">{row.fri}</div>)}</td>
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
														<div className="pt-2 pb-4 text-muted-foreground">{notice.description}</div>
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
