import { StatsCard } from '@/components/ui/stats-card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { useState, useRef } from 'react';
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

export default function Attendance() {
	// Stats array for dashboard cards
	const stats = [
		{
			title: 'Present Today',
			value: 142,
			icon: <Users className="h-5 w-5" />,
			description: 'Faculty marked present',
			variant: 'success' as const,
		},
		{
			title: 'Avg. Attendance',
			value: '94.2%',
			icon: <TrendingUp className="h-5 w-5" />,
			description: 'This month',
			trend: { value: 3.5, isPositive: true },
			variant: 'primary' as const,
		},
		{
			title: 'Late Arrivals',
			value: 23,
			icon: <Clock className="h-5 w-5" />,
			description: 'Today',
			variant: 'warning' as const,
		},
		{
			title: 'Absent',
			value: 41,
			icon: <XCircle className="h-5 w-5" />,
			description: 'Today',
			variant: 'destructive' as const,
		},
	];
	// Export handler and state
	const [isExporting, setIsExporting] = useState(false);
	const handleConfirmExport = () => {};
	// State variables
	const [searchTerm, setSearchTerm] = useState('');
	const [isBulkMarking, setIsBulkMarking] = useState(false);
	const [exportDialogOpen, setExportDialogOpen] = useState(false);
	const [exportFormat, setExportFormat] = useState('csv');
	// Bulk Mark Present: set all faculty status to 'present'
	const handleBulkMarkPresent = () => {
		setIsBulkMarking(true);
		setTimeout(() => {
			// Simulate marking all as present
			// You would update attendanceData in a real app (state or store)
			setIsBulkMarking(false);
			alert('All faculty marked present for today!');
		}, 1200);
	};

	// Export Monthly Report: open export dialog
	const handleExportReport = () => {
		setExportDialogOpen(true);
	};

	// Mark Attendance: simulate marking attendance for selected faculty
	const handleMarkAttendance = () => {
		alert('Attendance marked for selected faculty!');
	};

	// View Calendar: simulate navigation to calendar page
	const handleViewCalendar = () => {
		alert('Navigating to calendar view...');
	};

	// Send Reminders: simulate sending reminders
	const handleSendReminders = () => {
		alert('Reminders sent to absent/late faculty!');
	};

// ...imports...

// ...component code...

// Place all JSX inside the main Attendance component's return statement
// Ensure all arrays/objects are properly closed

// Remove misplaced JSX fragments from the top level

	const attendanceData = [
			{ id: 'F001', name: 'Dr. Sarah Johnson', department: 'Computer Science', status: 'present', checkIn: '08:45 AM', checkOut: '05:30 PM', hours: '8h 45m', weeklyRate: 95 },
			{ id: 'F002', name: 'Prof. Michael Chen', department: 'Mathematics', status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: '9h 00m', weeklyRate: 100 },
			{ id: 'F003', name: 'Dr. Emily Rodriguez', department: 'Physics', status: 'late', checkIn: '09:15 AM', checkOut: '--', hours: '--', weeklyRate: 88 },
			{ id: 'F004', name: 'Prof. David Wilson', department: 'Chemistry', status: 'absent', checkIn: '--', checkOut: '--', hours: '--', weeklyRate: 92 },
			{ id: 'F005', name: 'Dr. Lisa Thompson', department: 'Biology', status: 'present', checkIn: '08:30 AM', checkOut: '05:45 PM', hours: '9h 15m', weeklyRate: 98 },
			{ id: 'F006', name: 'Dr. John Lee', department: 'Computer Science', status: 'present', checkIn: '08:50 AM', checkOut: '05:40 PM', hours: '8h 50m', weeklyRate: 97 },
			{ id: 'F007', name: 'Prof. Anna Kim', department: 'Mathematics', status: 'present', checkIn: '09:05 AM', checkOut: '06:10 PM', hours: '9h 05m', weeklyRate: 99 },
			{ id: 'F008', name: 'Dr. Mark Brown', department: 'Physics', status: 'late', checkIn: '09:20 AM', checkOut: '--', hours: '--', weeklyRate: 85 },
			{ id: 'F009', name: 'Prof. Susan Clark', department: 'Chemistry', status: 'absent', checkIn: '--', checkOut: '--', hours: '--', weeklyRate: 90 },
			{ id: 'F010', name: 'Dr. Kevin White', department: 'Biology', status: 'present', checkIn: '08:35 AM', checkOut: '05:50 PM', hours: '9h 15m', weeklyRate: 96 },
			{ id: 'F011', name: 'Dr. Rachel Green', department: 'Computer Science', status: 'present', checkIn: '08:55 AM', checkOut: '05:35 PM', hours: '8h 40m', weeklyRate: 94 },
			{ id: 'F012', name: 'Prof. Tom Harris', department: 'Mathematics', status: 'present', checkIn: '09:10 AM', checkOut: '06:15 PM', hours: '9h 05m', weeklyRate: 98 },
			{ id: 'F013', name: 'Dr. Olivia King', department: 'Physics', status: 'late', checkIn: '09:25 AM', checkOut: '--', hours: '--', weeklyRate: 87 },
			{ id: 'F014', name: 'Prof. Ethan Scott', department: 'Chemistry', status: 'absent', checkIn: '--', checkOut: '--', hours: '--', weeklyRate: 91 },
			{ id: 'F015', name: 'Dr. Mia Evans', department: 'Biology', status: 'present', checkIn: '08:40 AM', checkOut: '05:55 PM', hours: '9h 15m', weeklyRate: 97 },
		{ 
			id: 'F016', 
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
		<div className="min-h-screen bg-background" aria-label="Attendance Management Page">
			{/* Hero Section */}
			<div className="relative overflow-hidden bg-gradient-hero border-b" role="banner">
				<div className="absolute inset-0 bg-black/10" />
				<div className="relative container py-12">
					<div className="max-w-4xl mx-auto text-center text-white" tabIndex={0} aria-label="Attendance Management Hero">
						<h1 className="text-4xl font-bold mb-4">
							Attendance Management
						</h1>
						<p className="text-lg opacity-90 mb-6">
							Track and manage faculty attendance with real-time insights
						</p>
						<div className="flex flex-wrap justify-center gap-4">
							<Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm" onClick={handleMarkAttendance} aria-label="Mark Attendance">
								<CheckCircle className="mr-2 h-4 w-4" />
								Mark Attendance
							</Button>
							<Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" onClick={handleExportReport} aria-label="Export Attendance Report">
								<Download className="mr-2 h-4 w-4" />
								Export Report
							</Button>
						</div>
					</div>
				</div>
			</div>

			<div className="container py-8 space-y-8" role="main">
				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" aria-label="Attendance Stats Grid">
					{stats.map((stat, index) => (
						   <StatsCard {...stat} key={index} />
					))}
				</div>

					<div className="lg:col-span-2 flex flex-col gap-8" aria-label="Attendance Table Section">
						<Card className="shadow-soft" tabIndex={0} aria-label="Today's Attendance Table">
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
									<div className="flex gap-2" role="search">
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
											aria-label="Search faculty"
										/>
									</div>
								</div>
							</CardHeader>
							{/* Monthly Summary Card moved directly below header */}
							<Card className="shadow-soft mt-4" tabIndex={0} aria-label="Monthly Summary">
								<CardHeader>
									<CardTitle>Monthly Summary</CardTitle>
									<CardDescription>August 2025</CardDescription>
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
							<CardContent>
								<Table>
									<TableBody>
										{attendanceData.map(faculty => (
											<TableRow key={faculty.id}>
												<TableCell className="py-2 px-2 whitespace-nowrap">
													<div className="flex items-center gap-1">
														<span className="font-medium">{faculty.name}</span>
														<span className="text-xs text-muted-foreground ml-1">({faculty.id})</span>
													</div>
												</TableCell>
												<TableCell className="py-2 px-2 whitespace-nowrap">{faculty.department}</TableCell>
												<TableCell className="py-2 px-2 whitespace-nowrap">{faculty.status}</TableCell>
												<TableCell className="py-2 px-2 whitespace-nowrap">{faculty.checkIn}</TableCell>
												<TableCell className="py-2 px-2 whitespace-nowrap">{faculty.checkOut}</TableCell>
												<TableCell className="py-2 px-2 whitespace-nowrap">{faculty.hours}</TableCell>
												<TableCell className="py-2 px-2 whitespace-nowrap">{faculty.weeklyRate}%</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							</CardContent>
						</Card>

						{/* Quick Actions */}
						<Card className="shadow-soft" tabIndex={0} aria-label="Quick Actions">
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<PieChart className="h-5 w-5 text-primary" />
									Quick Actions
								</CardTitle>
							</CardHeader>
							<CardContent className="space-y-3">
								<Button className="w-full justify-start" variant="outline" aria-label="Bulk Mark Present" onClick={handleBulkMarkPresent} disabled={isBulkMarking}>
									{isBulkMarking ? <span className="animate-spin mr-2 h-4 w-4"><CheckCircle /></span> : <CheckCircle className="mr-2 h-4 w-4" />}
									Bulk Mark Present
								</Button>
								<Button className="w-full justify-start" variant="outline" aria-label="Export Monthly Report" onClick={handleExportReport}>
									<Download className="mr-2 h-4 w-4" />
									Export Monthly Report
								</Button>
								<Button className="w-full justify-start" variant="outline" aria-label="View Calendar" onClick={handleViewCalendar}>
									<Calendar className="mr-2 h-4 w-4" />
									View Calendar
								</Button>
								<Button className="w-full justify-start" variant="outline" aria-label="Send Reminders" onClick={handleSendReminders}>
									<AlertCircle className="mr-2 h-4 w-4" />
									Send Reminders
								</Button>
							</CardContent>
						</Card>

						{/* Attendance Summary */}
						<Card className="shadow-soft" tabIndex={0} aria-label="Monthly Summary">
							<CardHeader>
								<CardTitle>Monthly Summary</CardTitle>
								<CardDescription>November 2024</CardDescription>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="grid grid-cols-2 gap-4">
									<div className="text-center p-3 bg-green-50 rounded-lg dark:bg-green-950">
										<div className="text-2xl font-bold text-green-700 dark:text-green-300">94.2%</div>
										<div className="text-xs text-green-600 dark:text-green-400">Average</div>
									{/* Export Dialog */}
									<Dialog open={exportDialogOpen} onOpenChange={setExportDialogOpen}>
										<DialogContent aria-label="Export Attendance Report Dialog">
											<DialogHeader>
												<DialogTitle>Export Attendance Report</DialogTitle>
											</DialogHeader>
											<div className="space-y-4">
												<div>
													<label htmlFor="export-format" className="block text-sm font-medium">Choose format</label>
													<select
														id="export-format"
														value={exportFormat}
														onChange={e => setExportFormat(e.target.value)}
														className="mt-1 block w-full border rounded px-2 py-1"
														aria-label="Select export format"
													>
														<option value="csv">CSV</option>
														<option value="xlsx">Excel (.xlsx)</option>
														<option value="pdf">PDF</option>
													</select>
												</div>
											</div>
											<DialogFooter>
												<Button onClick={handleConfirmExport} disabled={isExporting} aria-label="Confirm Export">
													{isExporting ? <span className="animate-spin mr-2 h-4 w-4"><Download /></span> : <Download className="mr-2 h-4 w-4" />}
													Export
												</Button>
												<Button variant="outline" onClick={() => setExportDialogOpen(false)} aria-label="Cancel Export">Cancel</Button>
											</DialogFooter>
										</DialogContent>
									</Dialog>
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
	);
}
