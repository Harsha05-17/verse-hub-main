
import React, { useMemo, useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../../components/ui/avatar';
import { Switch } from '../../components/ui/switch';
import {
	Breadcrumb,
	BreadcrumbList,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbPage,
	BreadcrumbSeparator
} from '../../components/ui/breadcrumb';
import NotificationsList from './components/NotificationsList';
import PerformanceAnalytics from './components/PerformanceAnalytics';
import SmartCalendar from './components/SmartCalendar';
import ResearchTrend from './components/ResearchTrend';
import QuickActions from './components/QuickActions';
import CollaborativeNotes from './components/CollaborativeNotes';
import BulkMessaging from './components/BulkMessaging';

function getCalendarEvents(faculty, courses, meetings, publications) {
	const today = new Date();
	const events = [];
	courses.forEach((c) => {
		for (let i = 0; i < 30; i++) {
			const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
			if ([1, 3, 5].includes(d.getDay())) {
				events.push({
					date: d.toISOString().slice(0, 10),
					type: 'Class',
					title: `${c.name} (${c.code})`,
					color: '#6366f1',
					details: `Class session for ${c.name}`
				});
			}
		}
	});
	meetings.forEach(m => {
		events.push({
			date: m.date,
			type: 'Meeting',
			title: m.title || 'Meeting',
			color: '#f59e42',
			details: m.description || 'Faculty meeting'
		});
	});
	publications.forEach(p => {
		if (p.authors?.includes(faculty?.name)) {
			const pubAnniv = new Date(p.year, today.getMonth(), today.getDate());
			events.push({
				date: pubAnniv.toISOString().slice(0, 10),
				type: 'Publication',
				title: p.title,
				color: '#10b981',
				details: `Published in ${p.journal}`
			});
		}
	});
	return events;
}

function getGreeting(name: string) {
	const hour = new Date().getHours();
	if (hour < 12) return `Good Morning, Prof. ${name}`;
	if (hour < 18) return `Good Afternoon, Prof. ${name}`;
	return `Good Evening, Prof. ${name}`;
}


const defaultWidgets = [
	{ key: 'classesToday', label: 'Classes Today' },
	{ key: 'attendanceThisMonth', label: 'Attendance This Month' },
	{ key: 'publications', label: 'Research Publications' },
	{ key: 'coursesAssigned', label: 'Courses Assigned' },
	{ key: 'crossCourseAlerts', label: 'Cross-Course Alerts' },
];

// Track which widgets are visible
const getInitialWidgetState = () => {
	const saved = localStorage.getItem('faculty_dashboard_widgets');
	if (saved) return JSON.parse(saved);
	return Object.fromEntries(defaultWidgets.map(w => [w.key, true]));
};

const FacultyDashboard: React.FC = () => {
	const [widgets, setWidgets] = useState(getInitialWidgetState());
	useEffect(() => {
		localStorage.setItem('faculty_dashboard_widgets', JSON.stringify(widgets));
	}, [widgets]);
	const navigate = useNavigate();
	const user = useStore(s => s.user);
	const facultyList = useStore(s => s.faculty);
	const meetings = useStore(s => s.meetings);
	const courses = useStore(s => s.courses);
	const publications = useStore(s => s.publications);
	const notifications = useStore(s => s.notifications);
	const setFacultyList = useStore(s => s.addFaculty);
	let attendanceRecords = useStore(s => s.attendanceRecords);
	const widgetOrderRef = useRef<string[]>([]);

	const faculty = useMemo(() => facultyList.find(f => f.email === user?.email), [facultyList, user]);

	useEffect(() => {
		if (!faculty && user && user.role === 'faculty') {
			setFacultyList({
				name: user.name,
				email: user.email,
				department: user.department || '',
				position: 'Faculty',
				phone: user.phone || '',
				hireDate: new Date().toISOString().slice(0, 10),
				status: 'active',
				role: 'faculty',
				avatar: user.avatar || undefined,
			});
		}
	}, [faculty, user, setFacultyList]);

	useEffect(() => {
		if (attendanceRecords.length === 0 && faculty) {
			const now = new Date();
			attendanceRecords = Array.from({ length: 12 }, (_, i) => {
				const d = new Date(now.getFullYear(), now.getMonth() - (11 - i), 10);
				return {
					id: `mock-att-${i}`,
					studentId: 'S1000',
					studentName: faculty.name,
					courseId: 'C101',
					date: d.toISOString().slice(0, 10),
					status: i % 3 === 0 ? 'absent' : 'present',
				};
			});
		}
	}, [attendanceRecords.length, faculty]);

	const today = new Date().toISOString().slice(0, 10);
	const myClassesToday = useMemo(() => meetings.filter(m => m.date === today && m.attendees.includes(faculty?.name)), [meetings, faculty, today]);
	const attendanceThisMonth = useMemo(() => {
		const now = new Date();
		const month = now.getMonth();
		const year = now.getFullYear();
		const records = attendanceRecords.filter(a => {
			const d = new Date(a.date);
			return d.getMonth() === month && d.getFullYear() === year && a.studentName === faculty?.name;
		});
		if (!records.length) return 0;
		const present = records.filter(r => r.status === 'present').length;
		return Math.round((present / records.length) * 100);
	}, [attendanceRecords, faculty]);
	const myPublications = useMemo(() => publications.filter(p => p.authors?.includes(faculty?.name)), [publications, faculty]);
	const studentsAtRisk = 3; // Placeholder
	const topJournal = myPublications.length > 0 ? myPublications.reduce((acc, p) => {
		acc[p.journal] = (acc[p.journal] || 0) + 1; return acc;
	}, {} as Record<string, number>) : {};
	const mostPublishedJournal = Object.entries(topJournal).sort((a, b) => b[1] - a[1])[0]?.[0];
	const aiRecommendations = [
		studentsAtRisk > 0 ? `${studentsAtRisk} students may be at risk. Consider reaching out.` : null,
		mostPublishedJournal ? `You publish most in: ${mostPublishedJournal}` : null,
		myPublications.length > 10 ? 'Strong research record! Consider mentoring junior faculty.' : null
	].filter(Boolean);
	const impactMetrics = [
		{ label: 'Students Taught', value: 120 },
		{ label: 'Research Impact (Citations)', value: myPublications.reduce((acc, p) => acc + (p.citations || 0), 0) },
		{ label: 'Mentorship Outcomes', value: 'Excellent' }
	];
	const myCourses = useMemo(() => courses.filter(c => c.faculty === faculty?.name), [courses, faculty]);
	const recentNotifications = useMemo(() => notifications.slice(-5).reverse(), [notifications]);
	const calendarEvents = useMemo(() => getCalendarEvents(faculty, myCourses, meetings, publications), [faculty, myCourses, meetings, publications]);
	const [selectedEvent, setSelectedEvent] = useState(null);
	const totalStudents = 42;
	const avgAttendance = myCourses.length
		? Math.round(
				myCourses.reduce((acc, c) => {
					const records = attendanceRecords.filter(a => a.courseId === c.id);
					if (!records.length) return acc;
					const present = records.filter(r => r.status === 'present').length;
					return acc + present / records.length;
				}, 0) * (100 / myCourses.length)
			)
		: 0;
	const upcomingAssignments = 2;
	const pendingReviews = 1;
	const attendanceTrend = [];
	const chartNow = new Date();
	for (let i = 11; i >= 0; i--) {
		const d = new Date(chartNow.getFullYear(), chartNow.getMonth() - i, 1);
		const label = d.toLocaleString('default', { month: 'short', year: '2-digit' });
		const monthRecords = attendanceRecords.filter(a => {
			const ad = new Date(a.date);
			return ad.getMonth() === d.getMonth() && ad.getFullYear() === d.getFullYear() && a.studentName === faculty?.name;
		});
		const present = monthRecords.filter(r => r.status === 'present').length;
		const percent = monthRecords.length ? Math.round((present / monthRecords.length) * 100) : 0;
		const deptFaculty = facultyList.filter(f => f.department === faculty?.department);
		let deptSum = 0, deptCount = 0;
		deptFaculty.forEach(f => {
			const fRecords = attendanceRecords.filter(a => {
				const ad = new Date(a.date);
				return ad.getMonth() === d.getMonth() && ad.getFullYear() === d.getFullYear() && a.studentName === f.name;
			});
			if (fRecords.length) {
				const fPresent = fRecords.filter(r => r.status === 'present').length;
				deptSum += fPresent / fRecords.length;
				deptCount++;
			}
		});
		const deptAvg = deptCount ? Math.round((deptSum / deptCount) * 100) : 0;
		attendanceTrend.push({ month: label, attendance: percent, deptAvg });
	}
	const pubYears = Array.from(new Set(publications.flatMap(p => p.authors?.includes(faculty?.name) ? [p.year] : []))).filter((y): y is number => typeof y === 'number').sort((a, b) => a - b);
	const pubTrend = pubYears.map(year => ({
		year,
		publications: publications.filter(p => p.authors?.includes(faculty?.name) && p.year === year).length,
		citations: publications.filter(p => p.authors?.includes(faculty?.name) && p.year === year).reduce((acc, p) => acc + (p.citations || 0), 0)
	}));

       const fileInputRef = useRef<HTMLInputElement | null>(null);
       const [uploading, setUploading] = useState(false);
       const [uploadSuccess, setUploadSuccess] = useState(false);

       function handleMarkAttendance() {
	       navigate('/faculty/attendance?date=' + today);
       }

       function handleUploadMaterials() {
	       if (fileInputRef.current) {
		       fileInputRef.current.value = '';
		       fileInputRef.current.click();
	       }
       }

       function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
	       const file = e.target.files?.[0];
	       if (!file) return;
	       setUploading(true);
	       // Simulate upload delay for demo
	       setTimeout(() => {
		       setUploading(false);
		       setUploadSuccess(true);
		       setTimeout(() => setUploadSuccess(false), 2000);
	       }, 1200);
       }

       function handleStartMeeting() {
	       window.open('/meeting?facultyName=' + faculty?.name, '_blank');
       }

	if (!faculty) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-background">
				<div className="text-center">
					<h2 className="text-2xl font-bold mb-2">Faculty Profile Not Found</h2>
					<p className="text-muted-foreground mb-4">Your user account is not linked to a faculty profile. Please contact the administrator or ensure your email matches a faculty record.</p>
				</div>
			</div>
		);
	}

		   return (
			   <div className="min-h-screen bg-background animate-fade-in">
				   <header className="py-10 text-center bg-gradient-to-r from-primary to-secondary border-b shadow-lg animate-fade-in">
					   <h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg">{getGreeting(faculty.name)}</h1>
					   <div className="flex flex-col items-center gap-2">
						   <Avatar className="h-20 w-20"><AvatarImage src={faculty.avatar} alt={faculty.name} /><AvatarFallback>{faculty.name[0]}</AvatarFallback></Avatar>
						   <div className="text-lg text-white/90">{faculty.position}</div>
					   </div>
					   {/* Quick Actions Buttons Centered Below Associate Professor */}
					   <div className="mt-6 flex justify-center">
						   <div className="w-full max-w-2xl">
							   <QuickActions
								   onMarkAttendance={handleMarkAttendance}
								   onUploadMaterials={handleUploadMaterials}
								   onStartMeeting={handleStartMeeting}
							   />
							   {/* Hidden file input for upload */}
							   <input
								   type="file"
								   ref={fileInputRef}
								   className="hidden"
								   onChange={handleFileChange}
								   accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.zip,.rar,.png,.jpg,.jpeg,.csv"
							   />
							   {/* Uploading and success feedback */}
							   {uploading && (
								   <div className="absolute left-1/2 -translate-x-1/2 top-2 bg-blue-100 text-blue-700 px-3 py-1 rounded shadow animate-pulse text-sm font-semibold z-20">Uploading...</div>
							   )}
							   {uploadSuccess && (
								   <div className="absolute left-1/2 -translate-x-1/2 top-2 bg-green-100 text-green-700 px-3 py-1 rounded shadow animate-fade-in text-sm font-semibold z-20">Material uploaded!</div>
							   )}
						   </div>
					   </div>
				   </header>
				   <main className="container py-8 space-y-12 animate-fade-in">
					   {/* Section: Customizable Widgets Selector */}
					   <section aria-labelledby="dashboard-customize-heading">
						   <Card className="max-w-xl mx-auto mb-8 border-2 border-blue-400 shadow-xl rounded-xl bg-gradient-to-br from-white/90 to-blue-50/80 backdrop-blur-md">
							   <CardHeader>
								   <CardTitle id="dashboard-customize-heading" className="text-xl font-bold tracking-tight text-blue-900">Customize Dashboard</CardTitle>
							   </CardHeader>
							   <CardContent className="flex flex-wrap gap-3 justify-center">
								   {defaultWidgets.map((widget, idx) => (
									   <div
										   key={widget.key}
										   className="flex items-center gap-3 border-2 border-blue-200 rounded-lg px-4 py-2 bg-white/80 shadow-md hover:shadow-xl transition-shadow duration-200 cursor-pointer group"
										   style={{ minWidth: 180 }}
									   >
										   <Switch
											   checked={widgets[widget.key]}
											   onCheckedChange={checked => setWidgets(w => ({ ...w, [widget.key]: checked }))}
											   id={`switch-${widget.key}`}
											   className="scale-110 group-hover:ring-2 group-hover:ring-blue-400"
										   />
										   <label htmlFor={`switch-${widget.key}`} className="font-semibold cursor-pointer flex-1 text-base text-blue-900 group-hover:text-blue-700 transition-colors">
											   {widget.label}
										   </label>
										   <span className="text-xs text-muted-foreground ml-1">Show</span>
									   </div>
								   ))}
							   </CardContent>
						   </Card>
					   </section>

					   {/* Section: Calendar & Analytics */}
							<section aria-labelledby="dashboard-calendar-analytics-heading">
								<h2 id="dashboard-calendar-analytics-heading" className="text-2xl font-bold mb-4 text-primary">Schedule & Analytics</h2>
											<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
												{widgets['classesToday'] && <div className="rounded-xl shadow-xl bg-white/90 p-4 hover:shadow-blue-200 transition-shadow duration-200"><SmartCalendar events={calendarEvents} /></div>}
												{/* Upcoming Events Card */}
																				<div className="rounded-xl shadow-xl bg-white/90 p-4 flex flex-col gap-2 min-h-[220px] max-h-[360px] hover:shadow-indigo-200 transition-shadow duration-200">
												  <div className="font-bold text-indigo-700 text-lg mb-2">Upcoming Events</div>
																								  <ul className="max-h-[220px] overflow-y-auto space-y-2">
																    {calendarEvents && calendarEvents.length > 0 ? (
																      calendarEvents
																        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
																        .map((e, i) => (
																          <li key={i} className="flex items-center bg-white rounded-xl shadow border-l-4 border-indigo-500 px-4 py-3 gap-4">
																            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 text-white font-bold text-xs shadow mr-2 border-2 border-white">
																              {new Date(e.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
																            </span>
																            <div className="flex-1">
																              <div className="text-base font-semibold text-indigo-900 truncate">{e.title}</div>
																              <div className="text-xs text-muted-foreground">{e.details || e.type}</div>
																            </div>
																          </li>
																        ))
																    ) : (
																      <li className="text-muted-foreground text-sm">No upcoming events.</li>
																    )}
																  </ul>
												</div>
												{widgets['attendanceThisMonth'] && <div className="rounded-xl shadow-xl bg-white/90 p-4 hover:shadow-green-200 transition-shadow duration-200"><PerformanceAnalytics attendanceTrend={attendanceTrend} /></div>}
								</div>
							</section>

					   {/* Section: Research & Notifications */}
					   <section aria-labelledby="dashboard-research-notifications-heading">
						   <h2 id="dashboard-research-notifications-heading" className="text-2xl font-bold mb-4 text-primary">Research & Notifications</h2>
						   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
							   {widgets['publications'] && <div className="rounded-xl shadow-xl bg-white/90 p-4 hover:shadow-purple-200 transition-shadow duration-200"><ResearchTrend pubTrend={pubTrend} /></div>}
							   <div className="rounded-xl shadow-xl bg-white/90 p-4 hover:shadow-blue-200 transition-shadow duration-200">
								   <NotificationsList notifications={recentNotifications} onView={id => navigate(`/faculty/notifications/${id}`)} />
							   </div>
						   </div>
					   </section>

					   {/* Section: Collaboration */}
					   <section aria-labelledby="dashboard-collaboration-heading">
						   <h2 id="dashboard-collaboration-heading" className="text-2xl font-bold mb-4 text-primary">Collaboration</h2>
						   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
							   <div className="rounded-xl shadow-xl bg-white/90 p-4 hover:shadow-purple-200 transition-shadow duration-200">
								   <CollaborativeNotes />
							   </div>
							   <div className="rounded-xl shadow-xl bg-white/90 p-4 hover:shadow-pink-200 transition-shadow duration-200">
								   <BulkMessaging />
							   </div>
						   </div>
					   </section>

				   </main>
			   </div>
		   );
};

export default FacultyDashboard;
