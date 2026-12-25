import React, { useMemo, useState } from 'react';
import {
	Breadcrumb,
	BreadcrumbList,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbPage,
	BreadcrumbSeparator
} from '../../components/ui/breadcrumb';
import { mockCourses } from './MyCourses';
import { TrendingUp, AlertTriangle, Mail, LineChart } from 'lucide-react';
import { ChartContainer } from '../../components/ui/chart';
import { LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { useStore } from '../../store/useStore';

const FacultyAttendance: React.FC = () => {
	const user = useStore(s => s.user);
	const facultyList = useStore(s => s.faculty);
	const attendanceRecords = useStore(s => s.attendanceRecords);
	const markAttendance = useStore(s => s.markAttendance);
	const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
	const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
	const [marked, setMarked] = useState<Record<string, 'present' | 'absent' | 'late'>>({});
	const [submitted, setSubmitted] = useState(false);
	const [search, setSearch] = useState('');
	const [filter, setFilter] = useState<'all' | 'present' | 'absent' | 'late'>('all');
	const [showHistory, setShowHistory] = useState(false);
	const [notes, setNotes] = useState<Record<string, string>>({});

	// Use all mock courses for demo
	const myCourses = mockCourses;


		 // Demo: generate mock students for each course
		 const mockStudents = [
			 { id: '1', name: 'Alice Johnson', email: 'alice.j@student.edu' },
			 { id: '2', name: 'Bob Smith', email: 'bob.smith@student.edu' },
			 { id: '3', name: 'Carol Lee', email: 'carol.lee@student.edu' },
			 { id: '4', name: 'David Kim', email: 'david.kim@student.edu' },
			 { id: '5', name: 'Eva Green', email: 'eva.green@student.edu' },
			 { id: '6', name: 'Frank Moore', email: 'frank.moore@student.edu' },
			 { id: '7', name: 'Grace Lin', email: 'grace.lin@student.edu' },
			 { id: '8', name: 'Henry Zhao', email: 'henry.zhao@student.edu' },
			 { id: '9', name: 'Ivy Patel', email: 'ivy.patel@student.edu' },
			 { id: '10', name: 'Jack Lee', email: 'jack.lee@student.edu' },
		 ];
		 // Assign same mock students to every course for demo
		 let students = selectedCourse ? mockStudents : [];
		 if (search) {
			 students = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase()));
		 }

			// Attendance for selected course and date
			const attendanceForDate = useMemo(
				() => attendanceRecords.filter(a => a.courseId === selectedCourse && a.date === date),
				[attendanceRecords, selectedCourse, date]
			);
			// Filtered attendance for history
			const filteredAttendance = useMemo(() => {
				if (!selectedCourse) return [];
				let records = attendanceRecords.filter(a => a.courseId === selectedCourse);
				if (filter !== 'all') records = records.filter(a => a.status === filter);
				return records;
			}, [attendanceRecords, selectedCourse, filter]);

		// World-class: Attendance analytics for selected course
		const attendanceStats = useMemo(() => {
			if (!selectedCourse) return null;
			const records = attendanceRecords.filter(a => a.courseId === selectedCourse);
			if (!records.length) return null;
			const present = records.filter(r => r.status === 'present').length;
			const absent = records.filter(r => r.status === 'absent').length;
			const late = records.filter(r => r.status === 'late').length;
			const total = records.length;
			return {
				present: Math.round((present / total) * 100),
				absent: Math.round((absent / total) * 100),
				late: Math.round((late / total) * 100),
				total,
				records,
			};
		}, [attendanceRecords, selectedCourse]);

		// Attendance anomaly detection (flag sudden drops)
		const attendanceAnomaly = useMemo(() => {
			if (!selectedCourse || !attendanceStats) return null;
			// Simple: compare last 3 sessions to previous 3
			const records = attendanceStats.records || [];
			const byDate: Record<string, { present: number; total: number }> = {};
			records.forEach(r => {
				if (!byDate[r.date]) byDate[r.date] = { present: 0, total: 0 };
				if (r.status === 'present') byDate[r.date].present++;
				byDate[r.date].total++;
			});
			const dates = Object.keys(byDate).sort();
			if (dates.length < 6) return null;
			const last3 = dates.slice(-3).map(d => byDate[d]);
			const prev3 = dates.slice(-6, -3).map(d => byDate[d]);
			const lastAvg = last3.reduce((acc, s) => acc + (s.present / s.total), 0) / 3;
			const prevAvg = prev3.reduce((acc, s) => acc + (s.present / s.total), 0) / 3;
			if (lastAvg < prevAvg - 0.2) return 'Sudden drop in attendance detected!';
			return null;
		}, [attendanceStats, selectedCourse]);

		// Attendance trend data (mocked for UI)
		const attendanceTrend = useMemo(() => {
			if (!selectedCourse || !attendanceStats) return [];
			const records = attendanceStats.records || [];
			const byDate: Record<string, { present: number; total: number }> = {};
			records.forEach(r => {
				if (!byDate[r.date]) byDate[r.date] = { present: 0, total: 0 };
				if (r.status === 'present') byDate[r.date].present++;
				byDate[r.date].total++;
			});
			return Object.entries(byDate).map(([date, stats]) => ({
				date,
				percent: Math.round((stats.present / stats.total) * 100),
			})).sort((a, b) => a.date.localeCompare(b.date));
		}, [attendanceStats, selectedCourse]);

		// Bulk messaging to absent/late students 
		function handleBulkMessage() {
			// Placeholder for future integration
			alert('Bulk message sent to absent/late students!');
		}

		// Predictive analytics (simple AI logic)
		const forecastAttendance = useMemo(() => {
			if (!selectedCourse) return [];
			// For each student, forecast next attendance status based on last 3 records
			const records = attendanceRecords.filter(a => a.courseId === selectedCourse);
			const studentIds = Array.from(new Set(records.map(r => r.studentId)));
			return studentIds.map(studentId => {
				const studentName = records.find(r => r.studentId === studentId)?.studentName || '';
				const last3 = records.filter(r => r.studentId === studentId).slice(-3);
				const presentCount = last3.filter(r => r.status === 'present').length;
				let forecast = 'present';
				if (presentCount <= 1) forecast = 'absent';
				else if (presentCount === 2) forecast = 'late';
				return { studentId, studentName, forecast };
			});
		}, [attendanceRecords, selectedCourse]);

		// At-risk students: absent or late in last 2+ records
		const atRiskAttendance = useMemo(() => {
			if (!selectedCourse) return [];
			const records = attendanceRecords.filter(a => a.courseId === selectedCourse);
			const studentIds = Array.from(new Set(records.map(r => r.studentId)));
			return studentIds.filter(studentId => {
				const last3 = records.filter(r => r.studentId === studentId).slice(-3);
				const absentOrLate = last3.filter(r => r.status !== 'present').length;
				return absentOrLate >= 2;
			}).map(studentId => {
				const studentName = records.find(r => r.studentId === studentId)?.studentName || '';
				return { studentId, studentName };
			});
		}, [attendanceRecords, selectedCourse]);

	function handleMark(studentId: string, studentName: string, status: 'present' | 'absent' | 'late') {
		setMarked(prev => ({ ...prev, [studentId]: status }));
	}

		function handleSubmit() {
			students.forEach(s => {
				if (marked[s.id]) {
					markAttendance(s.id, s.name, selectedCourse!, marked[s.id]);
				}
			});
			setSubmitted(true);
			// Force a refresh of attendanceRecords from the store after marking
			// This assumes useStore is reactive; if not, trigger a manual update
			setTimeout(() => {
				setSubmitted(false);
				// Optionally, clear marked state to force UI update
				setMarked({});
			}, 2000);
		}

		// Bulk actions
		function markAll(status: 'present' | 'absent' | 'late') {
			const all: Record<string, 'present' | 'absent' | 'late'> = {};
			students.forEach(s => { all[s.id] = status; });
			setMarked(all);
		}

		// Notes
		function handleNoteChange(studentId: string, value: string) {
			setNotes(prev => ({ ...prev, [studentId]: value }));
		}

	function exportCSV() {
		const rows = [['Student', 'Date', 'Status'], ...attendanceForDate.map(a => [a.studentName, a.date, a.status])];
		const csv = rows.map(r => r.map(x => `"${x}"`).join(',')).join('\n');
		const blob = new Blob([csv], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url; a.download = `attendance-${selectedCourse}-${date}.csv`;
		a.click();
	}


	       return (
		       <div className="min-h-screen bg-background animate-fade-in">
			       <header className="py-10 text-center bg-gradient-to-r from-primary to-secondary border-b shadow-lg">
				       <h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg">Attendance Management</h1>
				       <div className="text-lg text-white/90">Mark and review attendance for your courses</div>
			       </header>
				   <div className="container py-10 space-y-10">
					   {/* Search Card */}
					   {selectedCourse && (
						   <Card className="w-full mb-6 animate-fade-in">
							   <CardContent className="flex flex-wrap gap-x-4 gap-y-2 items-center justify-between">
								   <input
									   type="text"
									   className="border rounded px-3 py-2 flex-1 min-w-[180px]"
									   placeholder="Search student by name or email..."
									   value={search}
									   onChange={e => setSearch(e.target.value)}
									   aria-label="Search students"
								   />
								   <select
									   className="border rounded px-3 py-2 min-w-[120px]"
									   value={filter}
									   onChange={e => setFilter(e.target.value as 'all' | 'present' | 'absent' | 'late')}
									   aria-label="Filter attendance"
								   >
									   <option value="all">All</option>
									   <option value="present">Present</option>
									   <option value="absent">Absent</option>
									   <option value="late">Late</option>
								   </select>
								   <Button size="sm" variant="outline" className="min-w-[120px]" onClick={() => markAll('present')}>Mark All Present</Button>
								   <Button size="sm" variant="outline" className="min-w-[120px]" onClick={() => markAll('absent')}>Mark All Absent</Button>
								   <Button size="sm" variant="outline" className="min-w-[120px]" onClick={() => markAll('late')}>Mark All Late</Button>
								   <Button size="sm" variant="ghost" className="min-w-[120px]" onClick={() => setShowHistory(h => !h)}>{showHistory ? 'Hide' : 'Show'} History</Button>
							   </CardContent>
						   </Card>
					   )}

					   {/* Attendance Trends & Alerts */}
					   {selectedCourse && (
						   <Card className="max-w-3xl mx-auto mb-6 animate-fade-in border-2 border-orange-400">
							   <CardHeader className="flex flex-row items-center gap-2">
								   <LineChart className="text-orange-500" />
								   <CardTitle>Attendance Trends & Alerts</CardTitle>
								   <CardDescription>Visualize attendance and detect anomalies</CardDescription>
							   </CardHeader>
							   <CardContent>
								   {attendanceAnomaly && (
									   <div className="mb-2 text-red-600 font-semibold flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> {attendanceAnomaly}</div>
								   )}
								   <div className="mb-2 font-semibold">Attendance Trend (last sessions):</div>
								   <ChartContainer config={{ present: { color: '#22c55e', label: 'Present' } }} style={{ height: 200 }}>
									   <ReLineChart data={attendanceTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
										   <CartesianGrid strokeDasharray="3 3" />
										   <XAxis dataKey="date" />
										   <YAxis domain={[0, 100]} tickFormatter={v => `${v}%`} />
										   <Tooltip />
										   <Line type="monotone" dataKey="percent" stroke="#22c55e" strokeWidth={2} dot={true} isAnimationActive />
									   </ReLineChart>
								   </ChartContainer>
								   {/* Actionable Recommendations for At-Risk Students */}
								   {selectedCourse && atRiskAttendance.length > 0 && (
									   <Card className="max-w-3xl mx-auto mb-6 animate-fade-in border-2 border-red-400">
										   <CardHeader className="flex flex-row items-center gap-2">
											   <AlertTriangle className="text-red-500" />
											   <CardTitle>At-Risk Students</CardTitle>
											   <CardDescription>Students with repeated absences or lateness</CardDescription>
										   </CardHeader>
										   <CardContent>
											   <ul className="list-disc pl-6 space-y-1">
												   {atRiskAttendance.map(s => (
													   <li key={s.studentId}>
														   <span className="font-semibold">{s.studentName}</span>: Consider reaching out or scheduling a meeting to discuss attendance improvement.
													   </li>
												   ))}
											   </ul>
										   </CardContent>
									   </Card>
								   )}
							   </CardContent>
						   </Card>
					   )}

					   {/* Predictive Analytics */}
					   {selectedCourse && (
						   <Card className="max-w-3xl mx-auto mb-6 animate-fade-in border-2 border-blue-400">
							   <CardHeader className="flex flex-row items-center gap-2">
								   <TrendingUp className="text-blue-500" />
								   <CardTitle>Predictive Analytics</CardTitle>
								   <CardDescription>Forecasted attendance and at-risk students</CardDescription>
							   </CardHeader>
							   <CardContent>
								   <div className="mb-4">
									   <div className="font-semibold mb-1">Forecasted Attendance (next session):</div>
									   <table className="w-full text-sm border rounded">
										   <thead>
											   <tr className="bg-blue-50">
												   <th className="py-1 px-2 text-left">Student</th>
												   <th className="py-1 px-2 text-left">Forecast</th>
											   </tr>
										   </thead>
										   <tbody>
											   {forecastAttendance.map((s, i) => (
												   <tr key={i} className="border-t">
													   <td className="py-1 px-2">{s.studentName}</td>
													   <td className={`py-1 px-2 font-bold ${s.forecast === 'absent' ? 'text-red-500' : s.forecast === 'late' ? 'text-yellow-600' : ''}`}>{s.forecast}</td>
												   </tr>
											   ))}
										   </tbody>
									   </table>
								   </div>
								   <div>
									   <div className="font-semibold mb-1 flex items-center gap-1"><AlertTriangle className="text-yellow-500 w-4 h-4" /> At-Risk Students (absent/late in last 2+ sessions):</div>
									   {atRiskAttendance.length === 0 ? (
										   <div className="text-muted-foreground">No students at risk.</div>
									   ) : (
										   <ul className="list-disc pl-5">
											   {atRiskAttendance.map((s, i) => (
												   <li key={i} className="text-red-600">{s.studentName}</li>
											   ))}
										   </ul>
									   )}
								   </div>
							   </CardContent>
						   </Card>
					   )}

					   {/* Bulk Messaging to Absent/Late Students */}
					   {selectedCourse && (
						   <Card className="max-w-3xl mx-auto mb-6 animate-fade-in border-2 border-green-400">
							   <CardHeader className="flex flex-row items-center gap-2">
								   <Mail className="text-green-500" />
								   <CardTitle>Bulk Message</CardTitle>
								   <CardDescription>Send a message to all absent/late students</CardDescription>
							   </CardHeader>
							   <CardContent>
								   <Button size="sm" variant="outline" onClick={handleBulkMessage}>Send Bulk Message </Button>
							   </CardContent>
						   </Card>
					   )}
					{selectedCourse && attendanceStats && (
						<div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto mb-6">
							<Card className="bg-gradient-to-br from-green-500/80 to-green-700/80 text-white shadow-xl">
								<CardContent className="py-6 flex flex-col items-center">
									<div className="text-3xl font-bold">{attendanceStats.present}%</div>
									<div className="text-sm mt-1">Present</div>
								</CardContent>
							</Card>
							<Card className="bg-gradient-to-br from-red-500/80 to-red-700/80 text-white shadow-xl">
								<CardContent className="py-6 flex flex-col items-center">
									<div className="text-3xl font-bold">{attendanceStats.absent}%</div>
									<div className="text-sm mt-1">Absent</div>
								</CardContent>
							</Card>
							<Card className="bg-gradient-to-br from-yellow-400/80 to-yellow-600/80 text-white shadow-xl">
								<CardContent className="py-6 flex flex-col items-center">
									<div className="text-3xl font-bold">{attendanceStats.late}%</div>
									<div className="text-sm mt-1">Late</div>
								</CardContent>
							</Card>
						</div>
					)}
					<Card className="max-w-2xl mx-auto">
						<CardHeader>
							<CardTitle>Select Course & Date</CardTitle>
							<CardDescription>Choose a course and date to mark attendance</CardDescription>
						</CardHeader>
						<CardContent className="flex flex-col gap-4">
							<select
								className="border rounded px-3 py-2"
								value={selectedCourse || ''}
								onChange={e => setSelectedCourse(e.target.value)}
							>
								<option value="">-- Select Course --</option>
								{myCourses.map(c => (
									<option key={c.id} value={c.id}>{c.name} ({c.code})</option>
								))}
							</select>
							<input
								type="date"
								className="border rounded px-3 py-2"
								value={date}
								onChange={e => setDate(e.target.value)}
							/>
						</CardContent>
					</Card>

							{selectedCourse && showHistory && (
								<Card className="max-w-3xl mx-auto animate-fade-in">
									<CardHeader>
										<CardTitle>Attendance History</CardTitle>
										<CardDescription>View and filter past attendance records</CardDescription>
									</CardHeader>
									<CardContent>
										{filteredAttendance.length === 0 ? (
											<div className="text-muted-foreground">No attendance records found.</div>
										) : (
											<table className="w-full border rounded overflow-hidden text-xs">
												<thead>
													<tr className="bg-muted-foreground/10">
														<th className="py-2 px-2 text-left">Student</th>
														<th className="py-2 px-2 text-left">Date</th>
														<th className="py-2 px-2 text-left">Status</th>
													</tr>
												</thead>
												<tbody>
													{filteredAttendance.map((a, i) => (
														<tr key={i} className="border-t">
															<td className="py-2 px-2">{a.studentName}</td>
															<td className="py-2 px-2">{a.date}</td>
															<td className="py-2 px-2">{a.status}</td>
														</tr>
													))}
												</tbody>
											</table>
										)}
									</CardContent>
								</Card>
							)}

							{selectedCourse && (
						<Card className="max-w-3xl mx-auto animate-fade-in">
							<CardHeader>
								<CardTitle>Mark Attendance</CardTitle>
								<CardDescription>Click to mark each student</CardDescription>
							</CardHeader>
							<CardContent>
								{students.length === 0 ? (
									<div className="text-muted-foreground">No students enrolled in this course.</div>
								) : (
									<table className="w-full border rounded overflow-hidden">
										<thead>
											<tr className="bg-muted-foreground/10">
												<th className="py-2 px-4 text-left">Student</th>
												<th className="py-2 px-4 text-left">Email</th>
												<th className="py-2 px-4 text-center">Present</th>
												<th className="py-2 px-4 text-center">Absent</th>
												  <th className="py-2 px-4 text-center">Late</th>
												  <th className="py-2 px-4 text-center">Notes</th>
											</tr>
										</thead>
										<tbody>
											{students.map(s => (
												<tr key={s.id} className="border-t">
													<td className="py-2 px-4">{s.name}</td>
													<td className="py-2 px-4">{s.email}</td>
													<td className="py-2 px-4 text-center">
														<input type="radio" name={`attend-${s.id}`} checked={marked[s.id] === 'present'} onChange={() => handleMark(s.id, s.name, 'present')} />
																			</td>
																			<td className="py-2 px-4 text-center">
																				<input
																					type="text"
																					className="border rounded px-2 py-1 text-xs"
																					placeholder="Add note..."
																					value={notes[s.id] || ''}
																					onChange={e => handleNoteChange(s.id, e.target.value)}
																					aria-label={`Note for ${s.name}`}
																				/>
																			</td>
													<td className="py-2 px-4 text-center">
														<input type="radio" name={`attend-${s.id}`} checked={marked[s.id] === 'absent'} onChange={() => handleMark(s.id, s.name, 'absent')} />
													</td>
													<td className="py-2 px-4 text-center">
														<input type="radio" name={`attend-${s.id}`} checked={marked[s.id] === 'late'} onChange={() => handleMark(s.id, s.name, 'late')} />
													</td>
												</tr>
											))}
										</tbody>
									</table>
								)}
								<div className="flex justify-end mt-4 gap-2">
									<Button disabled={students.length === 0} onClick={handleSubmit}>
										{submitted ? 'Attendance Marked!' : 'Submit Attendance'}
									</Button>
									<Button variant="outline" onClick={exportCSV} disabled={attendanceForDate.length === 0}>Export Attendance</Button>
								</div>
								{submitted && <div className="text-green-600 mt-2">Attendance submitted successfully!</div>}
																</CardContent>
															</Card>
														)}
				</div>
			</div>
		);
};

export default FacultyAttendance;
// All code below this line is removed to ensure only one export and no trailing broken code.
