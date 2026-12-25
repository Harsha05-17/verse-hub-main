// --- MOCK COURSES FOR DEMO/ANALYTICS ---
export const mockCourses = [
	{
		id: 'c1',
		code: 'MATH101',
		name: 'Calculus I',
		department: 'Mathematics',
		semester: 'Fall 2024',
		credits: 4,
		description: 'Introduction to Calculus for first-year students.',
		attendance: 100,
		gradeDistribution: { A: 10, B: 8, C: 3, D: 1 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c2',
		code: 'PHYS102',
		name: 'Physics I',
		department: 'Physics',
		semester: 'Fall 2024',
		credits: 4,
		description: 'Fundamentals of mechanics, waves, and thermodynamics.',
		attendance: 98,
		gradeDistribution: { A: 12, B: 7, C: 2, D: 0 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c3',
		code: 'CHEM101',
		name: 'General Chemistry',
		department: 'Chemistry',
		semester: 'Fall 2024',
		credits: 4,
		description: 'Basic principles of chemistry for science majors.',
		attendance: 95,
		gradeDistribution: { A: 8, B: 10, C: 4, D: 1 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c4',
		code: 'CS101',
		name: 'Introduction to Programming',
		department: 'Computer Science',
		semester: 'Fall 2024',
		credits: 3,
		description: 'Learn programming fundamentals using Python.',
		attendance: 99,
		gradeDistribution: { A: 15, B: 5, C: 2, D: 0 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c5',
		code: 'ENG101',
		name: 'English Composition',
		department: 'English',
		semester: 'Fall 2024',
		credits: 3,
		description: 'Develop writing and critical reading skills.',
		attendance: 97,
		gradeDistribution: { A: 9, B: 11, C: 1, D: 1 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c6',
		code: 'BIO101',
		name: 'Biology I',
		department: 'Biology',
		semester: 'Fall 2024',
		credits: 4,
		description: 'Introduction to cell biology and genetics.',
		attendance: 96,
		gradeDistribution: { A: 11, B: 7, C: 3, D: 1 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c7',
		code: 'HIST101',
		name: 'World History',
		department: 'History',
		semester: 'Fall 2024',
		credits: 3,
		description: 'Survey of world civilizations from ancient to modern times.',
		attendance: 94,
		gradeDistribution: { A: 7, B: 12, C: 4, D: 0 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c8',
		code: 'ECON101',
		name: 'Principles of Economics',
		department: 'Economics',
		semester: 'Fall 2024',
		credits: 3,
		description: 'Introduction to micro- and macroeconomics.',
		attendance: 93,
		gradeDistribution: { A: 10, B: 9, C: 3, D: 1 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c9',
		code: 'PSY101',
		name: 'Introduction to Psychology',
		department: 'Psychology',
		semester: 'Fall 2024',
		credits: 3,
		description: 'Overview of psychological concepts and theories.',
		attendance: 92,
		gradeDistribution: { A: 13, B: 6, C: 2, D: 0 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c10',
		code: 'ART101',
		name: 'Art Appreciation',
		department: 'Fine Arts',
		semester: 'Fall 2024',
		credits: 2,
		description: 'Explore visual arts and their cultural impact.',
		attendance: 100,
		gradeDistribution: { A: 16, B: 3, C: 1, D: 0 },
		materials: [], assignments: [], announcements: [],
	},
	{
		id: 'c11',
		code: 'PHIL101',
		name: 'Introduction to Philosophy',
		department: 'Philosophy',
		semester: 'Fall 2024',
		credits: 3,
		description: 'Examine fundamental philosophical questions and thinkers.',
		attendance: 91,
		gradeDistribution: { A: 8, B: 10, C: 2, D: 0 },
		materials: [], assignments: [], announcements: [],
	},
];

import React, { useMemo, useState, useRef, useEffect } from 'react';
import { Search, PlusCircle, Users, BookOpen, ClipboardList, FileText, BarChart2 } from 'lucide-react';
import { Lightbulb, MessageCircle, Bell } from 'lucide-react';
import { ChartContainer } from '../../components/ui/chart';
import { BarChart as ReBarChart, Bar as ReBar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Calendar } from '../../components/ui/calendar';
import { addDays, isSunday, format, startOfMonth, endOfMonth } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { useStore } from '../../store/useStore';
import { useNavigate } from 'react-router-dom';

// Demo: generic mock students for every course
const mockStudents = [
	{ id: '1', name: 'Alice Johnson', email: 'alice.j@student.edu', attendance: '97%', grade: 'A' },
	{ id: '2', name: 'Bob Smith', email: 'bob.smith@student.edu', attendance: '95%', grade: 'B' },
	{ id: '3', name: 'Carol Lee', email: 'carol.lee@student.edu', attendance: '93%', grade: 'A-' },
	{ id: '4', name: 'David Kim', email: 'david.kim@student.edu', attendance: '96%', grade: 'B+' },
	{ id: '5', name: 'Eva Green', email: 'eva.green@student.edu', attendance: '98%', grade: 'A' },
	{ id: '6', name: 'Frank Moore', email: 'frank.moore@student.edu', attendance: '92%', grade: 'B' },
	{ id: '7', name: 'Grace Lin', email: 'grace.lin@student.edu', attendance: '99%', grade: 'A+' },
	{ id: '8', name: 'Henry Zhao', email: 'henry.zhao@student.edu', attendance: '94%', grade: 'B-' },
	{ id: '9', name: 'Ivy Patel', email: 'ivy.patel@student.edu', attendance: '96%', grade: 'A' },
	{ id: '10', name: 'Jack Lee', email: 'jack.lee@student.edu', attendance: '95%', grade: 'B+' },
];
const mockAssignments = [
	{ id: 'a1', title: 'Assignment 1', due: '2025-09-01', status: 'Open' },
	{ id: 'a2', title: 'Assignment 2', due: '2025-09-15', status: 'Open' },
];
const mockAnnouncements = [
	{ id: 'n1', title: 'Welcome to the course!', date: '2025-08-01' },
	{ id: 'n2', title: 'First assignment released', date: '2025-08-10' },
];
const mockMaterials = [
	{ id: 'm1', name: 'Syllabus.pdf', url: '#' },
	{ id: 'm2', name: 'Lecture1.pptx', url: '#' },
];


const MyCourses: React.FC = () => {
	const attendanceRecords = useStore(s => s.attendanceRecords);
	const navigate = useNavigate();
		const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
		const [modalTab, setModalTab] = useState<'roster' | 'assignments' | 'materials' | 'announcements' | null>(null);
		const [uploading, setUploading] = useState(false);
		// New Course logic
		const [showCourseModal, setShowCourseModal] = useState(false);
		const [newCourseName, setNewCourseName] = useState("");
		const [newCourseCode, setNewCourseCode] = useState("");
		const [courses, setCourses] = useState(mockCourses);
		const modalRef = useRef<HTMLDivElement>(null);

		// Accessibility: close modal on Escape
		useEffect(() => {
			function handleKeyDown(e: KeyboardEvent) {
				if (e.key === 'Escape' && modalTab) {
					setModalTab(null);
					setSelectedCourse(null);
				}
			}
			window.addEventListener('keydown', handleKeyDown);
			return () => window.removeEventListener('keydown', handleKeyDown);
		}, [modalTab]);
	const [search, setSearch] = useState('');

	// Filtered courses by search
	const myCourses = useMemo(() =>
		courses.filter(c =>
			c.name.toLowerCase().includes(search.toLowerCase()) ||
			c.code.toLowerCase().includes(search.toLowerCase()) ||
			c.department.toLowerCase().includes(search.toLowerCase())
		),
		[search, courses]
	);

	// World-class: Calculate total students, attendance, and actionable stats
	const totalStudents = myCourses.length * mockStudents.length;
	const avgAttendance = myCourses.length
		? Math.round(myCourses.reduce((acc, c) => acc + c.attendance, 0) / myCourses.length)
		: 0;
	const upcomingAssignments = myCourses.length * mockAssignments.length;
	const pendingReviews = myCourses.length; // Demo: 1 per course

	// Attendance summary for each course (mocked)
	function getAttendanceSummary(courseId: string) {
		const records = attendanceRecords.filter(a => a.courseId === courseId);
		if (!records.length) return 'N/A';
		const present = records.filter(r => r.status === 'present').length;
		return `${Math.round((present / records.length) * 100)}%`;
	}

	// Upload materials (mocked)
	function handleUploadMaterial(e: React.ChangeEvent<HTMLInputElement>) {
		setUploading(true);
		setTimeout(() => setUploading(false), 1000); // Simulate upload
	}

	// Analytics (mocked)
	function getGradeDistribution(courseId: string) {
		return [
			{ grade: 'A', count: 10 },
			{ grade: 'B', count: 8 },
			{ grade: 'C', count: 3 },
			{ grade: 'D', count: 1 },
		];
	}

	// Performance Analytics: combine grade distributions for all courses
	const allGrades = ['A', 'B', 'C', 'D'];
	const gradeData = allGrades.map(grade => ({
		grade,
		count: myCourses.reduce((acc, c) => acc + (c.gradeDistribution[grade] || 0), 0)
	}));

	return (
					<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 animate-fade-in">
						<header className="py-8 text-center bg-gradient-to-r from-primary to-secondary border-b-4 border-blue-300 shadow-2xl relative">
							<h1 className="text-4xl md:text-5xl font-extrabold mb-1 text-white tracking-tight drop-shadow-xl">My Courses</h1>
							<div className="text-base md:text-lg text-white/90 font-medium">Courses assigned to you for the current semester</div>
						</header>

					{/* Stat Bar - visually stunning redesign, fixed spacing */}
											<div className="max-w-6xl mx-auto mt-6 z-10 relative">
												<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
													<div className="flex-1">
														<h1 className="text-2xl font-bold tracking-tight">My Courses</h1>
														<p className="text-muted-foreground text-sm">Overview of your assigned courses and teaching activities</p>
													</div>
													<div className="flex justify-end w-full md:w-auto">
														<Button onClick={() => setShowCourseModal(true)} className="w-full md:w-auto">
															<PlusCircle className="w-5 h-5 mr-2" /> New Course
														</Button>
													</div>
												</div>
												<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 animate-fade-in">
										{/* Students */}
										<Card className="relative overflow-visible shadow-md border-0 bg-gradient-to-br from-blue-500 via-blue-400 to-blue-600 text-white group min-h-[110px]">
											<div className="flex justify-center items-center w-full mt-1 mb-0.5">
												<span className="inline-flex items-center justify-center rounded-full bg-white/20 shadow p-2">
													<Users className="w-6 h-6 text-white drop-shadow" />
												</span>
											</div>
											<CardContent className="pt-1 pb-3 flex flex-col items-center">
												<div className="text-2xl font-extrabold drop-shadow-lg tracking-tight">{totalStudents}</div>
												<div className="text-xs mt-1 font-semibold tracking-wide uppercase">Students</div>
											</CardContent>
										</Card>
										{/* Attendance */}
										<Card className="relative overflow-visible shadow-md border-0 bg-gradient-to-br from-green-400 via-green-500 to-green-600 text-white group min-h-[110px]">
											<div className="flex justify-center items-center w-full mt-1 mb-0.5">
												<span className="inline-flex items-center justify-center rounded-full bg-white/20 shadow p-2">
													<BookOpen className="w-6 h-6 text-white drop-shadow" />
												</span>
											</div>
											<CardContent className="pt-1 pb-3 flex flex-col items-center">
												<div className="text-2xl font-extrabold drop-shadow-lg tracking-tight">{avgAttendance}%</div>
												<div className="text-xs mt-1 font-semibold tracking-wide uppercase">Attendance</div>
											</CardContent>
										</Card>
										{/* Assignments */}
										<Card className="relative overflow-visible shadow-md border-0 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 text-white group min-h-[110px]">
											<div className="flex justify-center items-center w-full mt-1 mb-0.5">
												<span className="inline-flex items-center justify-center rounded-full bg-white/20 shadow p-2">
													<ClipboardList className="w-6 h-6 text-white drop-shadow" />
												</span>
											</div>
											<CardContent className="pt-1 pb-3 flex flex-col items-center">
												<div className="text-2xl font-extrabold drop-shadow-lg tracking-tight">{upcomingAssignments}</div>
												<div className="text-xs mt-1 font-semibold tracking-wide uppercase">Assignments</div>
											</CardContent>
										</Card>
										{/* Reviews */}
										<Card className="relative overflow-visible shadow-md border-0 bg-gradient-to-br from-pink-500 via-pink-400 to-pink-600 text-white group min-h-[110px]">
											<div className="flex justify-center items-center w-full mt-1 mb-0.5">
												<span className="inline-flex items-center justify-center rounded-full bg-white/20 shadow p-2">
													<Bell className="w-6 h-6 text-white drop-shadow" />
												</span>
											</div>
											<CardContent className="pt-1 pb-3 flex flex-col items-center">
												<div className="text-2xl font-extrabold drop-shadow-lg tracking-tight">{pendingReviews}</div>
												<div className="text-xs mt-1 font-semibold tracking-wide uppercase">Reviews</div>
											</CardContent>
										</Card>
									</div>
								</div>

								{/* Search & Filter Bar - world class */}
								<div className="w-full max-w-3xl mx-auto mb-10 px-2">
									<div className="relative w-full">
										<input
											type="text"
											value={search}
											onChange={e => setSearch(e.target.value)}
											placeholder="Search by course, code, or department..."
											className="w-full pl-12 pr-3 py-3 rounded-2xl border border-blue-200 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-base"
											aria-label="Search courses"
										/>
										<Search className="absolute left-3 top-3 text-blue-400 w-6 h-6 pointer-events-none" />
									</div>
								</div>
						{/* World-class: Calendar and actionable insights */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-10">
							{/* Redesigned Upcoming Events Card */}
							  <Card className="shadow-md border-0 rounded-xl bg-white min-h-[220px] flex flex-col justify-between">
								<div className="absolute left-0 top-0 h-full w-2 bg-gradient-to-b from-blue-400 via-blue-300 to-blue-200 rounded-r-xl" />
												<CardHeader className="pb-1">
													<CardTitle className="text-base font-bold text-blue-700">Upcoming Events</CardTitle>
													<CardDescription className="text-xs text-blue-500">See your schedule at a glance</CardDescription>
												</CardHeader>
								<CardContent className="pt-2">
									{(() => {
										const today = new Date();
										let allEvents: { date: Date; label: string }[] = [];
										for (let m = 0; m < 12; m++) {
											const base = new Date(today.getFullYear(), m, 1);
											const start = startOfMonth(base);
											const end = endOfMonth(base);
											const days: Date[] = [];
											for (let d = start.getDate(); d <= end.getDate(); d++) {
												const date = new Date(base.getFullYear(), base.getMonth(), d);
												if (!isSunday(date)) days.push(date);
											}
											// Shuffle and pick 7
											for (let i = days.length - 1; i > 0; i--) {
												const j = Math.floor(Math.random() * (i + 1));
												[days[i], days[j]] = [days[j], days[i]];
											}
											const events = days.slice(0, 7).map((date, idx) => ({
												date,
												label: `Event ${idx + 1} (${format(date, 'MMM d')})`
											}));
											allEvents = allEvents.concat(events);
										}
										const eventDates = allEvents.map(e => e.date);
												// Show only one calendar, event list is scrollable and visually appealing
																										return <>
																																				<div className="w-full flex flex-col md:flex-row gap-6">
																																					{/* Calendar on the left */}
																																					<div className="md:w-1/2 w-full flex-shrink-0 flex justify-center items-start">
																																						<Calendar
																																							mode="multiple"
																																							selected={eventDates}
																																						/>
																																					</div>
																																					{/* Event list on the right */}
																																					<div className="md:w-1/2 w-full mt-6 md:mt-0">
																																						<div className="font-bold text-blue-700 text-lg mb-3">This Semester's Events</div>
																																						<ul className="max-h-64 overflow-y-auto space-y-3">
																																							{allEvents
																																								.sort((a, b) => a.date.getTime() - b.date.getTime())
																																								.map((e, i) => (
																																									<li
																																										key={i}
																																										className="flex items-center bg-white rounded-xl shadow-md border-l-4 border-blue-500 px-5 py-4 transition-all hover:shadow-lg hover:bg-blue-50 gap-4"
																																									>
																																																<span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white font-bold text-sm shadow mr-2 border-2 border-white group-hover:scale-105 transition-transform">
																																																	{format(e.date, 'MMM d')}
																																																</span>
																																										<span className="text-base font-semibold text-blue-900 flex-1 truncate" style={{ fontFamily: 'Inter, sans-serif' }}>{e.label}</span>
																																									</li>
																																								))}
																																						</ul>
																																					</div>
																																				</div>
																										</>;
									})()}
								</CardContent>
							</Card>
											  {/* Redesigned Performance Analytics Card - world class */}
											  <Card className="shadow-md border-0 rounded-xl bg-white min-h-[220px] flex flex-col justify-between">
																<CardHeader className="pb-1">
																	<CardTitle className="text-base font-bold text-indigo-700">Performance Analytics</CardTitle>
																	<CardDescription className="text-xs text-indigo-500">Grade distribution for all courses</CardDescription>
																</CardHeader>
																				<CardContent className="p-0 flex flex-col justify-start min-h-[180px] h-full">
																					{gradeData.length === 0 ? (
																						<div className="h-36 flex items-center justify-center text-muted-foreground">No data available.</div>
																					) : (
																						<div className="bg-indigo-50 rounded-b-xl w-full h-full flex items-start justify-center">
																							<ChartContainer config={{ grades: { color: '#6366f1', label: 'Grades' } }} style={{ height: 180, width: '100%', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
																								<ReBarChart data={gradeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }} width={380} height={180}>
																									<CartesianGrid strokeDasharray="3 3" />
																									<XAxis dataKey="grade" />
																									<YAxis allowDecimals={false} />
																									<Tooltip />
																									<ReBar dataKey="count" fill="#6366f1" isAnimationActive />
																								</ReBarChart>
																							</ChartContainer>
																						</div>
																					)}
																				</CardContent>
											</Card>
						</div>

																		{/* Utility Cards (left) and Smart Recommendations (right) in a two-column grid */}
																		<div className="max-w-6xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
																			{/* Left column: Utility cards stacked */}
																			<div className="flex flex-col gap-6">
																				{/* Live Notifications */}
																				<Card className="border-2 border-orange-400">
																					<CardHeader className="flex flex-row items-center gap-2">
																						<Bell className="text-orange-500" />
																						<CardTitle>Live Notifications</CardTitle>
																						<CardDescription>Stay updated on feedback, submissions, and schedule changes</CardDescription>
																					</CardHeader>
																					<CardContent>
																						<ul className="h-20 bg-muted-foreground/10 rounded p-2 overflow-y-auto text-xs divide-y">
																							<li className="py-1 flex justify-between"><span>New feedback received for Calculus I</span><span className="text-muted-foreground ml-2">Just now</span></li>
																							<li className="py-1 flex justify-between"><span>Assignment 1 submitted by Alice Johnson</span><span className="text-muted-foreground ml-2">2 min ago</span></li>
																							<li className="py-1 flex justify-between"><span>Schedule updated for Project guidelines posted</span><span className="text-muted-foreground ml-2">10 min ago</span></li>
																						</ul>
																					</CardContent>
																				</Card>
																				{/* Third-Party Integrations */}
																				<Card className="border-2 border-cyan-400">
																					<CardHeader className="flex flex-row items-center gap-2">
																						<Lightbulb className="text-cyan-500" />
																						<CardTitle>Third-Party Integrations</CardTitle>
																						<CardDescription>Connect with LMS, video, calendar, and analytics tools (coming soon)</CardDescription>
																					</CardHeader>
																					<CardContent>
																						<Button size="sm" variant="outline" disabled>Connect Integration (Future Feature)</Button>
																					</CardContent>
																				</Card>
																				{/* API Access & Webhooks */}
																				<Card className="border-2 border-indigo-400">
																					<CardHeader className="flex flex-row items-center gap-2">
																						<Lightbulb className="text-indigo-500" />
																						<CardTitle>API Access & Webhooks</CardTitle>
																						<CardDescription>Automate workflows and connect external systems (coming soon)</CardDescription>
																					</CardHeader>
																					<CardContent>
																						<Button size="sm" variant="outline" disabled>Manage API/Webhooks (Future Feature)</Button>
																					</CardContent>
																				</Card>
																				{/* Modular Plugins */}
																				<Card className="border-2 border-gray-400">
																					<CardHeader className="flex flex-row items-center gap-2">
																						<Lightbulb className="text-gray-500" />
																						<CardTitle>Modular Plugins</CardTitle>
																						<CardDescription>Add or manage custom faculty tools (coming soon)</CardDescription>
																					</CardHeader>
																					<CardContent>
																						<Button size="sm" variant="outline" disabled>Manage Plugins (Future Feature)</Button>
																					</CardContent>
																				</Card>
																				{/* Collaborative Document Editing */}
																				<Card className="border-2 border-purple-400">
																					<CardHeader className="flex flex-row items-center gap-2">
																						<Lightbulb className="text-purple-500" />
																						<CardTitle>Collaborative Document Editing</CardTitle>
																						<CardDescription>Edit course materials and research documents in real time (coming soon)</CardDescription>
																					</CardHeader>
																					<CardContent>
																						<Button size="sm" variant="outline" disabled>Start Collaborative Editing (Future Feature)</Button>
																					</CardContent>
																				</Card>
																			</div>
																										{/* Right column: Smart Recommendations (stretched to match left) */}
																										<div className="flex flex-col gap-6 h-full">
																											{/* Smart Recommendations */}
																											<Card className="border-2 border-blue-400 h-full flex flex-col flex-grow">
																												<CardHeader className="flex flex-row items-center gap-2">
																													<Lightbulb className="text-yellow-400" />
																													<CardTitle>Smart Recommendations</CardTitle>
																													<CardDescription>Suggested actions for your courses based on analytics</CardDescription>
																												</CardHeader>
																												<CardContent className="flex-1 flex flex-col">
																													<ul className="divide-y flex-1">
																														{myCourses.map(course => {
																															// Mocked logic: suggest improvement if attendance < 80% or grade C/D high
																															const attendance = getAttendanceSummary(course.id);
																															const grades = getGradeDistribution(course.id);
																															const lowAttendance = typeof attendance === 'string' && attendance !== 'N/A' && parseInt(attendance) < 80;
																															const highCD = grades.filter(g => g.grade === 'C' || g.grade === 'D').reduce((acc, g) => acc + g.count, 0) > 3;
																															return (
																																<li key={course.id} className="py-2">
																																	<span className="font-medium">{course.name}:</span>{' '}
																																	{lowAttendance && <span className="text-red-600 ml-2">Consider engaging activities to improve attendance.</span>}
																																	{highCD && <span className="text-yellow-700 ml-2">Review course material for clarity; many students have C/D grades.</span>}
																																	{!lowAttendance && !highCD && <span className="text-muted-foreground ml-2">No urgent actions needed.</span>}
																																</li>
																															);
																														})}
																													</ul>
																												</CardContent>
																											</Card>
																										</div>
																		</div>

						{/* Real-Time Chat & Announcements (UI only) */}
						<Card className="max-w-4xl mx-auto mb-8 animate-fade-in border-2 border-green-400">
							<CardHeader className="flex flex-row items-center gap-2">
								<MessageCircle className="text-green-500" />
								<CardTitle>Course Chat & Announcements</CardTitle>
								<CardDescription>Communicate with students in real time</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="flex flex-col md:flex-row gap-6">
									{/* Chat panel (mocked) */}
									<div className="flex-1">
										<div className="font-semibold mb-1">Live Chat</div>
										<div className="h-32 bg-muted-foreground/10 rounded p-2 mb-2 overflow-y-auto text-xs">[Chat messages will appear here]</div>
										<input type="text" className="border rounded px-2 py-1 w-full text-xs" placeholder="Type a message... (real-time coming soon)" disabled />
									</div>
									{/* Announcements panel (mocked) */}
									<div className="flex-1">
										<div className="font-semibold mb-1">Announcements</div>
										<ul className="h-32 bg-muted-foreground/10 rounded p-2 overflow-y-auto text-xs divide-y">
											   {mockAnnouncements.slice(-5).map(a => (
												   <li key={a.id} className="py-1 flex justify-between">
													   <span>{a.title}</span>
													   <span className="text-muted-foreground ml-2">{a.date}</span>
												   </li>
											   ))}
										</ul>
									</div>
								</div>
							</CardContent>
						</Card>


												{/* Course Analytics & Roster (left) and Assignment Grading & Calendar (right) in a two-column grid */}
												<div className="max-w-6xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
													{/* Left: Course Analytics & Roster */}
																				<Card className="border-2 border-lime-400 h-full flex flex-col flex-grow">
																					<CardHeader>
																						<CardTitle>Course Analytics & Roster</CardTitle>
																						<CardDescription>View analytics and manage rosters in real time</CardDescription>
																					</CardHeader>
																					<CardContent>
																						{myCourses.length === 0 ? (
																							<div className="text-muted-foreground">No courses assigned.</div>
																						) : (
																							<ul className="divide-y">
																								{myCourses.map(course => (
																									<li key={course.id} className="py-2">
																										<div className="font-semibold">{course.name} ({course.code})</div>
																										<div className="flex flex-wrap gap-4 text-xs mt-1">
																											<span>Enrolled: {mockStudents.length}</span>
																											<span>Avg. Attendance: {getAttendanceSummary(course.id)}</span>
																											<span>Assignments: {mockAssignments.length}</span>
																											<span>Materials: {mockMaterials.length}</span>
																										</div>
																										{/* Enhanced analytics section */}
																																				<div className="mt-3 grid grid-cols-2 gap-2 text-xs">
																																					<div className="bg-lime-50 rounded p-2 flex flex-col items-center">
																																						<span className="font-bold text-lime-700">Top Performer</span>
																																						<span>{mockStudents[0]?.name || 'N/A'}</span>
																																					</div>
																																					<div className="bg-lime-50 rounded p-2 flex flex-col items-center">
																																						<span className="font-bold text-lime-700">Lowest Attendance</span>
																																						<span>{mockStudents[mockStudents.length-1]?.name || 'N/A'}</span>
																																					</div>
																																															<div className="bg-lime-50 rounded p-2 flex flex-col items-center">
																																																<span className="font-bold text-lime-700">Most Active Day</span>
																																																<span>Wednesday</span>
																																															</div>
																																															<div className="bg-lime-50 rounded p-2 flex flex-col items-center">
																																																<span className="font-bold text-lime-700">Avg. Assignment Submission Time</span>
																																																<span>2.3 days before due</span>
																																															</div>
																																															<div className="bg-lime-50 rounded p-2 flex flex-col items-center col-span-2">
																																																<span className="font-bold text-lime-700">Recent Roster Changes</span>
																																																<span>No recent changes</span>
																																															</div>
																																				</div>
																										{/* Roster table preview */}
																										<div className="mt-3 overflow-x-auto">
																											<table className="min-w-full text-xs border rounded">
																												<thead>
																													<tr className="bg-lime-100">
																														<th className="px-2 py-1 text-left">Name</th>
																														<th className="px-2 py-1 text-left">Attendance</th>
																														<th className="px-2 py-1 text-left">Grade</th>
																													</tr>
																												</thead>
																												<tbody>
																													{mockStudents.slice(0, 3).map((student, idx) => (
																														<tr key={student.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-lime-50'}>
																															<td className="px-2 py-1">{student.name}</td>
																															<td className="px-2 py-1">{student.attendance || '95%'}</td>
																															<td className="px-2 py-1">{student.grade || 'A'}</td>
																														</tr>
																													))}
																												</tbody>
																											</table>
																											<div className="text-right mt-1">
																												<Button size="sm" variant="ghost" disabled>View Full Roster</Button>
																											</div>
																										</div>
																										{/* Real-time roster update UI (mocked) */}
																										<div className="mt-2">
																											<Button size="sm" variant="outline" disabled>Update Roster (Real-Time, Coming Soon)</Button>
																										</div>
																									</li>
																								))}
																							</ul>
																						)}
																					</CardContent>
																				</Card>
													{/* Right: Assignment Grading & Calendar */}
																				<Card className="border-2 border-pink-400 h-full flex flex-col flex-grow">
																					<CardHeader>
																						<CardTitle>Assignment Grading & Calendar</CardTitle>
																						<CardDescription>Grade assignments and sync deadlines to your calendar</CardDescription>
																					</CardHeader>
																					<CardContent>
																						{myCourses.length === 0 ? (
																							<div className="text-muted-foreground">No courses assigned.</div>
																						) : (
																							<ul className="divide-y">
																								{myCourses.map(course => (
																									<li key={course.id} className="py-2">
																										<div className="font-semibold">{course.name} ({course.code})</div>
																										<div className="flex flex-wrap gap-4 text-xs mt-1">
																											<span>Assignments: {mockAssignments.length}</span>
																											<span>Upcoming Deadlines: {mockAssignments.filter(a => a.due).length}</span>
																										</div>
																										{/* Enhanced grading analytics section */}
																										<div className="mt-3 grid grid-cols-2 gap-2 text-xs">
																											<div className="bg-pink-50 rounded p-2 flex flex-col items-center">
																												<span className="font-bold text-pink-700">Avg. Grade</span>
																												<span>{mockAssignments.length ? 'A-' : 'N/A'}</span>
																											</div>
																											<div className="bg-pink-50 rounded p-2 flex flex-col items-center">
																												<span className="font-bold text-pink-700">Most Graded</span>
																												<span>{mockAssignments[0]?.title || 'N/A'}</span>
																											</div>
																											<div className="bg-pink-50 rounded p-2 flex flex-col items-center col-span-2">
																												<span className="font-bold text-pink-700">Recent Grading Activity</span>
																												<span>No recent grading</span>
																											</div>
																										</div>
																										{/* Assignment grading table preview */}
																										<div className="mt-3 overflow-x-auto">
																											<table className="min-w-full text-xs border rounded">
																												<thead>
																													<tr className="bg-pink-100">
																														<th className="px-2 py-1 text-left">Assignment</th>
																														<th className="px-2 py-1 text-left">Due</th>
																														<th className="px-2 py-1 text-left">Status</th>
																													</tr>
																												</thead>
																												<tbody>
																													{mockAssignments.slice(0, 3).map((a, idx) => (
																														<tr key={a.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-pink-50'}>
																															<td className="px-2 py-1">{a.title}</td>
																															<td className="px-2 py-1">{a.due}</td>
																															<td className="px-2 py-1">Pending</td>
																														</tr>
																													))}
																												</tbody>
																											</table>
																											<div className="text-right mt-1">
																												<Button size="sm" variant="ghost" disabled>View All Assignments</Button>
																											</div>
																										</div>
																										{/* In-app grading UI (mocked) */}
																										{mockAssignments.length === 0 ? (
																											<div className="text-muted-foreground text-xs">No assignments to grade.</div>
																										) : (
																											<ul className="mt-2 space-y-1">
																												{mockAssignments.map(a => (
																													<li key={a.id} className="flex items-center gap-2">
																														<span>{a.title} (Due: {a.due})</span>
																														<Button size="sm" variant="outline" disabled>Grade (Coming Soon)</Button>
																														<Button size="sm" variant="ghost" disabled>Sync to Calendar</Button>
																													</li>
																												))}
																											</ul>
																										)}
																									</li>
																								))}
																							</ul>
																						)}
																					</CardContent>
																				</Card>
												</div>

						{/* World-class: Courses grid (using mockCourses for demo) */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
					{myCourses.length === 0 ? (
						<div className="col-span-full text-center text-muted-foreground py-12 text-lg">No courses found.</div>
					) : (
						myCourses.map(course => (
							<Card
								key={course.id}
								className="group shadow-2xl hover:scale-[1.03] hover:shadow-blue-200 transition-all duration-200 border-2 border-blue-100 bg-gradient-to-br from-white/90 to-blue-50/80 backdrop-blur-md relative overflow-hidden"
								tabIndex={0}
								aria-label={`Course: ${course.name}`}
							>
								{/* Accent bar */}
								<div className="absolute left-0 top-0 h-full w-2 bg-gradient-to-b from-blue-400 via-blue-300 to-blue-200 rounded-r-xl" />
								<div className="absolute right-4 top-4 opacity-10 group-hover:opacity-30 transition-opacity duration-200 text-blue-200 text-7xl pointer-events-none select-none">
									<BookOpen />
								</div>
								<CardHeader className="pb-2">
									<CardTitle className="text-xl font-extrabold flex items-center gap-2 text-blue-700">
										<BookOpen className="w-6 h-6 text-blue-400" />
										{course.name}
									</CardTitle>
									<CardDescription className="text-base font-medium text-blue-500 flex items-center gap-2">
										<span>{course.code}</span>
										<span className="mx-1">&bull;</span>
										<span>{course.department}</span>
									</CardDescription>
								</CardHeader>
								<CardContent className="space-y-2">
									<div className="flex flex-wrap gap-3 text-sm font-medium text-blue-900/90">
										<span className="flex items-center gap-1"><ClipboardList className="w-4 h-4 text-yellow-500" /> {mockAssignments.length} Assignments</span>
										<span className="flex items-center gap-1"><Users className="w-4 h-4 text-green-500" /> {mockStudents.length} Students</span>
										<span className="flex items-center gap-1"><FileText className="w-4 h-4 text-pink-500" /> {mockMaterials.length} Materials</span>
									</div>
									<div className="flex flex-wrap gap-4 text-xs text-blue-700/80">
										<span><strong>Semester:</strong> {course.semester}</span>
										<span><strong>Credits:</strong> {course.credits}</span>
										<span><strong>Attendance:</strong> {course.attendance}%</span>
									</div>
									{course.description && <div className="text-xs text-blue-700/70 mt-1"><strong>Description:</strong> {course.description}</div>}

									{/* Grouped Quick Actions */}
									<div className="flex flex-wrap gap-2 mt-3">
										<Button size="sm" variant="default" aria-label="View Roster" className="rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1"><Users className="w-4 h-4" /> Roster</Button>
										<Button size="sm" variant="outline" aria-label="View Assignments" className="rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1"><ClipboardList className="w-4 h-4" /> Assignments</Button>
										<Button size="sm" variant="ghost" aria-label="View Materials" className="rounded-full px-3 py-1 text-xs font-semibold flex items-center gap-1"><FileText className="w-4 h-4" /> Materials</Button>
									</div>

									{/* Analytics (mocked) */}
									<div className="mt-3">
										<strong className="text-xs text-blue-700/80">Grade Distribution:</strong>
										<div className="flex gap-2 mt-1">
											{Object.entries(course.gradeDistribution).map(([grade, count]) => (
												<span key={grade} className="px-2 py-1 rounded bg-blue-100/60 text-xs font-semibold text-blue-700 group-hover:bg-blue-200 transition-colors duration-200 shadow-sm border border-blue-200">{grade}: {count}</span>
											))}
										</div>
									</div>
								</CardContent>
							</Card>
						))
					)}
				</div>

									{/* World-class Modal for Course Details (Tabs) */}
									{modalTab && selectedCourse && (
										<div
											ref={modalRef}
											className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in"
											role="dialog"
											aria-modal="true"
											tabIndex={-1}
										>
											<Card className="max-w-lg w-full mx-auto animate-fade-in-up shadow-2xl border-2 border-blue-300 relative">
												<CardHeader className="flex flex-row items-center gap-4 border-b pb-2">
													<CardTitle className="text-lg font-bold flex-1">{(() => {
														switch (modalTab) {
															case 'roster': return 'Course Roster';
															case 'assignments': return 'Assignments';
															case 'materials': return 'Course Materials';
															case 'announcements': return 'Announcements';
															default: return '';
														}
													})()}</CardTitle>
													<nav className="flex gap-2" aria-label="Course Details Tabs">
														<Button size="sm" variant={modalTab === 'roster' ? 'default' : 'outline'} aria-current={modalTab === 'roster'} onClick={() => setModalTab('roster')}><Users className="w-4 h-4 mr-1" />Roster</Button>
														<Button size="sm" variant={modalTab === 'assignments' ? 'default' : 'outline'} aria-current={modalTab === 'assignments'} onClick={() => setModalTab('assignments')}><ClipboardList className="w-4 h-4 mr-1" />Assignments</Button>
														<Button size="sm" variant={modalTab === 'materials' ? 'default' : 'outline'} aria-current={modalTab === 'materials'} onClick={() => setModalTab('materials')}><FileText className="w-4 h-4 mr-1" />Materials</Button>
														<Button size="sm" variant={modalTab === 'announcements' ? 'default' : 'outline'} aria-current={modalTab === 'announcements'} onClick={() => setModalTab('announcements')}><Bell className="w-4 h-4 mr-1" />Announcements</Button>
													</nav>
												</CardHeader>
												<CardContent className="max-h-[60vh] overflow-y-auto">
													{modalTab === 'roster' && (
														<>
															<CardDescription>Enrolled students</CardDescription>
															<ul className="divide-y mt-4">
																{mockStudents.map(s => (
																	<li key={s.id} className="py-2 flex justify-between">
																		<span>{s.name}</span>
																		<span className="text-muted-foreground text-xs">{s.email}</span>
																	</li>
																))}
															</ul>
														</>
													)}
													{modalTab === 'assignments' && (
														<>
															<CardDescription>Manage assignments</CardDescription>
															<ul className="divide-y mt-4 mb-4">
																{mockAssignments.map(a => (
																	<li key={a.id} className="py-2 flex justify-between">
																		<span>{a.title}</span>
																		<span className="text-xs text-muted-foreground">Due: {a.due} | {a.status}</span>
																	</li>
																))}
															</ul>
														</>
													)}
													{modalTab === 'materials' && (
														<>
															<CardDescription>Upload or download materials</CardDescription>
															<ul className="divide-y mt-4 mb-4">
																{mockMaterials.map(m => (
																	<li key={m.id} className="py-2 flex justify-between">
																		<span>{m.name}</span>
																		<a href={m.url} className="text-primary text-xs" download>Download</a>
																	</li>
																))}
															</ul>
															<input type="file" className="mb-2" onChange={handleUploadMaterial} />
															{uploading && <div className="text-xs text-muted-foreground">Uploading...</div>}
														</>
													)}
													{modalTab === 'announcements' && (
														<>
															<CardDescription>Recent course announcements</CardDescription>
															<ul className="divide-y mt-4 mb-4">
																{mockAnnouncements.map(n => (
																	<li key={n.id} className="py-2 flex justify-between">
																		<span>{n.title}</span>
																		<span className="text-xs text-muted-foreground">{n.date}</span>
																	</li>
																))}
															</ul>
														</>
													)}
												</CardContent>
												<div className="flex justify-end gap-2 p-4 border-t">
													<Button size="sm" variant="outline" onClick={() => { setModalTab(null); setSelectedCourse(null); }} autoFocus>Close</Button>
												</div>
											</Card>
										</div>
									)}


			{/* New Course Modal */}
			<Dialog open={showCourseModal} onOpenChange={setShowCourseModal}>
				<DialogContent className="max-w-md">
					<DialogHeader>
						<DialogTitle>Add New Course</DialogTitle>
					</DialogHeader>
					<div className="space-y-4">
						<input
							className="border rounded px-2 py-1 w-full"
							placeholder="Course Name"
							value={newCourseName}
							onChange={e => setNewCourseName(e.target.value)}
						/>
						<input
							className="border rounded px-2 py-1 w-full"
							placeholder="Course Code"
							value={newCourseCode}
							onChange={e => setNewCourseCode(e.target.value)}
						/>
					</div>
					<div className="flex justify-end gap-2 mt-4">
						<Button variant="outline" onClick={() => setShowCourseModal(false)}>
							Cancel
						</Button>
						<Button
							onClick={() => {
								if (newCourseName.trim() && newCourseCode.trim()) {
									setCourses([
										...courses,
										{
											id: Date.now().toString(),
											name: newCourseName,
											code: newCourseCode,
											department: 'New',
											semester: 'Fall 2025',
											credits: 3,
											description: '',
											attendance: 100,
											gradeDistribution: { A: 0, B: 0, C: 0, D: 0 },
											materials: [], assignments: [], announcements: [],
										}
									]);
									setNewCourseName("");
									setNewCourseCode("");
									setShowCourseModal(false);
								}
							}}
							disabled={!newCourseName.trim() || !newCourseCode.trim()}
						>
							Save
						</Button>
					</div>
				</DialogContent>
			</Dialog>

		</div>
	);
};

export default MyCourses;
