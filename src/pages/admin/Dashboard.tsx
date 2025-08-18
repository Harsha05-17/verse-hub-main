import { useState } from 'react';
import { ChartContainer } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import MeetingModal from '@/components/common/MeetingModal';
import { Users, UserCheck, BookOpen, Award, Calendar, FileText, Plus } from 'lucide-react';

const recentActivities = [
	{ id: 1, type: 'recruitment', title: 'New Faculty Joined', status: 'Completed', description: 'Dr. Smith joined CS.', time: '2 hours ago' },
	{ id: 2, type: 'performance', title: 'Performance Review', status: 'Pending', description: 'Annual review for all staff.', time: '1 day ago' },
	{ id: 3, type: 'research', title: 'Research Grant Awarded', status: 'Completed', description: 'Physics dept. received grant.', time: '3 days ago' },
	{ id: 4, type: 'attendance', title: 'Attendance Updated', status: 'Completed', description: 'Attendance for May updated.', time: '5 days ago' },
];
const upcomingDeadlines = [
	{ title: 'Submit Grades', priority: 'high', description: 'Final grades due for all courses.', dueDate: '2025-08-15' },
	{ title: 'Research Proposal', priority: 'medium', description: 'Submit new research proposals.', dueDate: '2025-08-20' },
	{ title: 'Faculty Feedback', priority: 'low', description: 'Complete feedback forms.', dueDate: '2025-08-25' },
];
const departmentProgress = [
	{ name: 'CS', active: 12, total: 15, completion: 80 },
	{ name: 'Math', active: 10, total: 12, completion: 70 },
	{ name: 'Physics', active: 8, total: 10, completion: 90 },
	{ name: 'Chemistry', active: 7, total: 9, completion: 60 },
];

function AdminDashboard() {
	const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
	const [showAddFaculty, setShowAddFaculty] = useState(false);

		// Export analytics as CSV
		const handleExportAnalytics = () => {
			const csvRows = [
				'Department,Active,Total,Completion',
				...departmentProgress.map(d => `${d.name},${d.active},${d.total},${d.completion}`)
			];
			const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
			const url = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = 'department-analytics.csv';
			a.click();
		};

		// Chart feedback
		const [chartFeedback, setChartFeedback] = useState('');

		return (
			<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex flex-col">
				{/* Top Navbar */}
				<header className="py-8 text-center bg-gradient-hero border-b">
					<h1 className="text-4xl font-bold mb-2 text-white">Admin Dashboard</h1>
					<p className="text-lg opacity-90 mb-4 text-white">Your comprehensive faculty management system for modern universities</p>
					<div className="flex flex-wrap justify-center gap-4 mt-4">
						<Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm" onClick={() => setIsMeetingModalOpen(true)}>
							<Calendar className="mr-2 h-4 w-4" /> Schedule Meeting
						</Button>
						<Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" onClick={handleExportAnalytics} aria-label="Export Analytics">
							<FileText className="mr-2 h-4 w-4" /> Export Analytics
						</Button>
						<Button size="lg" className="bg-green-500 text-white shadow hover:bg-green-600 transition" onClick={() => setShowAddFaculty(true)}>
							<Plus className="mr-2 h-4 w-4" /> Add Faculty
						</Button>
					</div>
					{chartFeedback && <div className="mt-2 text-green-400 animate-fade-in" role="status">{chartFeedback}</div>}
				</header>
				{/* Main Content Layout */}
				<div className="flex flex-1 overflow-hidden">
					{/* Sidebar removed as requested */}
					{/* Dashboard Main */}
					<main className="flex-1 overflow-y-auto p-8">
						<header className="mb-8">
							<h1 className="text-4xl font-extrabold text-indigo-800 mb-2 animate-fade-in">Welcome to FacultyVerse Dashboard</h1>
							<p className="text-lg text-indigo-600 mb-4 animate-fade-in">Your comprehensive faculty management system for modern universities</p>
							{chartFeedback && <div className="mt-2 text-green-500 animate-fade-in" role="status">{chartFeedback}</div>}
						</header>
						<section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
							<Card className="shadow-lg hover:shadow-xl transition border-2 border-indigo-100">
								<CardHeader className="flex flex-row items-center justify-between pb-2">
									<CardTitle className="text-sm font-semibold text-indigo-700">Total Faculty</CardTitle>
									<Users className="h-5 w-5 text-indigo-400" />
								</CardHeader>
								<CardContent>
									<div className="text-3xl font-bold text-indigo-900">37</div>
									<p className="text-xs text-indigo-500">+2 this month</p>
								</CardContent>
							</Card>
							<Card className="shadow-lg hover:shadow-xl transition border-2 border-green-100">
								<CardHeader className="flex flex-row items-center justify-between pb-2">
									<CardTitle className="text-sm font-semibold text-green-700">Active Faculty</CardTitle>
									<UserCheck className="h-5 w-5 text-green-400" />
								</CardHeader>
								<CardContent>
									<div className="text-3xl font-bold text-green-900">32</div>
									<p className="text-xs text-green-500">86% active</p>
								</CardContent>
							</Card>
							<Card className="shadow-lg hover:shadow-xl transition border-2 border-blue-100">
								<CardHeader className="flex flex-row items-center justify-between pb-2">
									<CardTitle className="text-sm font-semibold text-blue-700">Ongoing Research</CardTitle>
									<BookOpen className="h-5 w-5 text-blue-400" />
								</CardHeader>
								<CardContent>
									<div className="text-3xl font-bold text-blue-900">14</div>
									<p className="text-xs text-blue-500">+1 new project</p>
								</CardContent>
							</Card>
							<Card className="shadow-lg hover:shadow-xl transition border-2 border-yellow-100">
								<CardHeader className="flex flex-row items-center justify-between pb-2">
									<CardTitle className="text-sm font-semibold text-yellow-700">Awards</CardTitle>
									<Award className="h-5 w-5 text-yellow-400" />
								</CardHeader>
								<CardContent>
									<div className="text-3xl font-bold text-yellow-900">5</div>
									<p className="text-xs text-yellow-500">+2 this year</p>
								</CardContent>
							</Card>
						</section>
						<section className="mb-8">
							<Card className="shadow-lg border-2 border-indigo-100">
								<CardHeader>
									<CardTitle className="text-lg font-bold text-indigo-700">Department Overview</CardTitle>
									<CardDescription className="text-indigo-500">Faculty distribution and progress by department</CardDescription>
								</CardHeader>
								<CardContent>
									<div className="space-y-4">
										{departmentProgress.map((dept) => (
											<div key={dept.name} className="flex items-center justify-between">
												<div className="font-medium w-24 text-indigo-700">{dept.name}</div>
												<Progress value={dept.completion} className="w-2/3" />
												<div className="text-sm text-indigo-500 w-20 text-right">
													{dept.active}/{dept.total} Active
												</div>
											</div>
										))}
									</div>
								</CardContent>
							</Card>
						</section>
						<section className="mb-8">
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<Card className="shadow-lg border-2 border-indigo-100">
									<CardHeader>
										<CardTitle className="text-lg font-bold text-indigo-700">Department Performance</CardTitle>
										<CardDescription className="text-indigo-500">Performance trends over the year</CardDescription>
									</CardHeader>
									<CardContent>
										<ChartContainer style={{ height: 220 }} config={{}}>
											<ResponsiveContainer width="100%" height="100%">
												<LineChart data={[{month:'Jan',score:80},{month:'Feb',score:85},{month:'Mar',score:90},{month:'Apr',score:88},{month:'May',score:92}]}
													onClick={() => setChartFeedback('You clicked on the performance chart!')}
												>
													<XAxis dataKey="month" />
													<YAxis />
													<CartesianGrid strokeDasharray="3 3" />
													<Tooltip />
													<Legend />
													<Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} />
												</LineChart>
											</ResponsiveContainer>
										</ChartContainer>
									</CardContent>
								</Card>
								<Card className="shadow-lg border-2 border-green-100">
									<CardHeader>
										<CardTitle className="text-lg font-bold text-green-700">Attendance Trends</CardTitle>
										<CardDescription className="text-green-500">Monthly attendance stats</CardDescription>
									</CardHeader>
									<CardContent>
										<ChartContainer style={{ height: 220 }} config={{}}>
											<ResponsiveContainer width="100%" height="100%">
												<BarChart data={[{month:'Jan',count:2},{month:'Feb',count:3},{month:'Mar',count:1},{month:'Apr',count:4},{month:'May',count:2}]}
													onClick={() => setChartFeedback('You clicked on the attendance chart!')}
												>
													<XAxis dataKey="month" />
													<YAxis />
													<CartesianGrid strokeDasharray="3 3" />
													<Tooltip />
													<Legend />
													<Bar dataKey="count" fill="#10b981" />
												</BarChart>
											</ResponsiveContainer>
										</ChartContainer>
									</CardContent>
								</Card>
							</div>
						</section>
						<section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
							<Card className="shadow-lg border-2 border-indigo-100">
								<CardHeader>
									<CardTitle className="text-lg font-bold text-indigo-700">Recent Activities</CardTitle>
								</CardHeader>
								<CardContent>
									<ul className="space-y-4">
										{recentActivities.map((activity) => (
											<li key={activity.id} className="flex items-start gap-3">
												<Badge variant={activity.status === 'Completed' ? 'default' : 'secondary'}>
													{activity.status}
												</Badge>
												<div>
													<div className="font-medium text-indigo-800">{activity.title}</div>
													<div className="text-xs text-indigo-500">{activity.description}</div>
													<div className="text-xs text-indigo-400">{activity.time}</div>
												</div>
											</li>
										))}
									</ul>
								</CardContent>
							</Card>
							<Card className="shadow-lg border-2 border-green-100">
								<CardHeader>
									<CardTitle className="text-lg font-bold text-green-700">Upcoming Deadlines</CardTitle>
								</CardHeader>
								<CardContent>
									<ul className="space-y-4">
										{upcomingDeadlines.map((deadline, i) => (
											<li key={i} className="flex items-start gap-3">
												<Badge variant={deadline.priority === 'high' ? 'destructive' : 'secondary'}>
													{deadline.priority.charAt(0).toUpperCase() + deadline.priority.slice(1)}
												</Badge>
												<div>
													<div className="font-medium text-green-800">{deadline.title}</div>
													<div className="text-xs text-green-500">{deadline.description}</div>
													<div className="text-xs text-green-400">Due: {deadline.dueDate}</div>
												</div>
											</li>
										))}
									</ul>
								</CardContent>
							</Card>
						</section>
					</main>
				</div>
				{/* Modals */}
				<MeetingModal isOpen={isMeetingModalOpen} onClose={() => setIsMeetingModalOpen(false)} />
				{showAddFaculty && (
					<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
						<Card className="w-[400px]">
							<CardHeader>
								<CardTitle>Add Faculty (Demo)</CardTitle>
								<CardDescription>This is a placeholder modal for adding faculty.</CardDescription>
							</CardHeader>
							<CardContent>
								<Button onClick={() => setShowAddFaculty(false)} className="w-full mt-4">Close</Button>
							</CardContent>
						</Card>
					</div>
				)}
			</div>
		);
}


export default AdminDashboard;



