import React, { useMemo, useState } from 'react';
import { TrendingUp, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { useStore } from '../../store/useStore';

// Mocked grades data (replace with real API/store in production)
const mockGrades = [
	// Additional mock data for more students and courses
	{ id: '26', student: 'Frank Moore', course: 'Calculus I', grade: 'B', score: 84 },
	{ id: '27', student: 'Frank Moore', course: 'Physics', grade: 'C', score: 75 },
	{ id: '28', student: 'Frank Moore', course: 'Chemistry', grade: 'B', score: 86 },
	{ id: '29', student: 'Frank Moore', course: 'English', grade: 'A', score: 91 },
	{ id: '30', student: 'Frank Moore', course: 'Computer Science', grade: 'A', score: 94 },
	{ id: '31', student: 'Grace Lin', course: 'Calculus I', grade: 'A', score: 93 },
	{ id: '32', student: 'Grace Lin', course: 'Physics', grade: 'A', score: 95 },
	{ id: '33', student: 'Grace Lin', course: 'Chemistry', grade: 'A', score: 97 },
	{ id: '34', student: 'Grace Lin', course: 'English', grade: 'B', score: 89 },
	{ id: '35', student: 'Grace Lin', course: 'Computer Science', grade: 'A', score: 96 },
	{ id: '36', student: 'Henry Zhao', course: 'Calculus I', grade: 'C', score: 72 },
	{ id: '37', student: 'Henry Zhao', course: 'Physics', grade: 'B', score: 81 },
	{ id: '38', student: 'Henry Zhao', course: 'Chemistry', grade: 'C', score: 74 },
	{ id: '39', student: 'Henry Zhao', course: 'English', grade: 'B', score: 85 },
	{ id: '40', student: 'Henry Zhao', course: 'Computer Science', grade: 'B', score: 87 },
	{ id: '41', student: 'Ivy Patel', course: 'Calculus I', grade: 'B', score: 86 },
	{ id: '42', student: 'Ivy Patel', course: 'Physics', grade: 'A', score: 92 },
	{ id: '43', student: 'Ivy Patel', course: 'Chemistry', grade: 'A', score: 94 },
	{ id: '44', student: 'Ivy Patel', course: 'English', grade: 'A', score: 95 },
	{ id: '45', student: 'Ivy Patel', course: 'Computer Science', grade: 'A', score: 97 },
	{ id: '46', student: 'Jack Lee', course: 'Calculus I', grade: 'C', score: 70 },
	{ id: '47', student: 'Jack Lee', course: 'Physics', grade: 'B', score: 80 },
	{ id: '48', student: 'Jack Lee', course: 'Chemistry', grade: 'B', score: 85 },
	{ id: '49', student: 'Jack Lee', course: 'English', grade: 'C', score: 73 },
	{ id: '50', student: 'Jack Lee', course: 'Computer Science', grade: 'B', score: 88 },
	// Calculus I
	{ id: '1', student: 'Alice Johnson', course: 'Calculus I', grade: 'A', score: 92 },
	{ id: '2', student: 'Bob Smith', course: 'Calculus I', grade: 'B', score: 85 },
	{ id: '3', student: 'Carol Lee', course: 'Calculus I', grade: 'C', score: 73 },
	{ id: '4', student: 'David Kim', course: 'Calculus I', grade: 'A', score: 95 },
	{ id: '5', student: 'Eva Green', course: 'Calculus I', grade: 'B', score: 88 },
	// Physics
	{ id: '6', student: 'Alice Johnson', course: 'Physics', grade: 'B', score: 85 },
	{ id: '7', student: 'Bob Smith', course: 'Physics', grade: 'A', score: 91 },
	{ id: '8', student: 'Carol Lee', course: 'Physics', grade: 'B', score: 82 },
	{ id: '9', student: 'David Kim', course: 'Physics', grade: 'A', score: 94 },
	{ id: '10', student: 'Eva Green', course: 'Physics', grade: 'C', score: 76 },
	// Chemistry
	{ id: '11', student: 'Alice Johnson', course: 'Chemistry', grade: 'A', score: 90 },
	{ id: '12', student: 'Bob Smith', course: 'Chemistry', grade: 'C', score: 74 },
	{ id: '13', student: 'Carol Lee', course: 'Chemistry', grade: 'B', score: 85 },
	{ id: '14', student: 'David Kim', course: 'Chemistry', grade: 'A', score: 96 },
	{ id: '15', student: 'Eva Green', course: 'Chemistry', grade: 'B', score: 88 },
	// English
	{ id: '16', student: 'Alice Johnson', course: 'English', grade: 'B', score: 87 },
	{ id: '17', student: 'Bob Smith', course: 'English', grade: 'B', score: 84 },
	{ id: '18', student: 'Carol Lee', course: 'English', grade: 'A', score: 93 },
	{ id: '19', student: 'David Kim', course: 'English', grade: 'A', score: 97 },
	{ id: '20', student: 'Eva Green', course: 'English', grade: 'A', score: 92 },
	// Computer Science
	{ id: '21', student: 'Alice Johnson', course: 'Computer Science', grade: 'A', score: 95 },
	{ id: '22', student: 'Bob Smith', course: 'Computer Science', grade: 'B', score: 88 },
	{ id: '23', student: 'Carol Lee', course: 'Computer Science', grade: 'A', score: 91 },
	{ id: '24', student: 'David Kim', course: 'Computer Science', grade: 'A', score: 98 },
	{ id: '25', student: 'Eva Green', course: 'Computer Science', grade: 'B', score: 86 },
];

const FacultyPerformance: React.FC = () => {
	const user = useStore(s => s.user);
	const facultyList = useStore(s => s.faculty);
	const courses = useStore(s => s.courses);
	const [search, setSearch] = useState('');
	const [filter, setFilter] = useState<'all' | 'A' | 'B' | 'C' | 'D' | 'F'>('all');
	const [grades] = useState(mockGrades);

	// Find faculty profile for current user
	const faculty = useMemo(() => facultyList.find(f => f.email === user?.email), [facultyList, user]);
	// Courses for this faculty
	const myCourses = useMemo(() => courses.filter(c => c.faculty === faculty?.name), [courses, faculty]);

	// Filter and search grades
	let myGrades = useMemo(() => grades.filter(g => myCourses.some(c => c.name === g.course)), [grades, myCourses]);
	if (search) {
		myGrades = myGrades.filter(g => g.student.toLowerCase().includes(search.toLowerCase()));
	}
	if (filter !== 'all') {
		myGrades = myGrades.filter(g => g.grade === filter);
	}

		// Analytics
		const total = myGrades.length;
		const avgScore = total ? (myGrades.reduce((acc, g) => acc + g.score, 0) / total).toFixed(1) : 'N/A';
		const gradeCounts = ['A', 'B', 'C', 'D', 'F'].map(grade => ({ grade, count: myGrades.filter(g => g.grade === grade).length }));

		// Predictive analytics (simple AI logic)
		// Forecast grade distribution for next term based on current scores
		const forecastGradeDistribution = useMemo(() => {
			// Simple model: assume similar distribution, but students with score <75 may drop a grade
			return myGrades.map(g => {
				let predictedGrade = g.grade;
				if (g.score < 75) {
					// Drop one grade
					const gradeOrder = ['A', 'B', 'C', 'D', 'F'];
					const idx = gradeOrder.indexOf(g.grade);
					if (idx < gradeOrder.length - 1) predictedGrade = gradeOrder[idx + 1];
				}
				return { ...g, predictedGrade };
			});
		}, [myGrades]);

		// At-risk students: score < 70
		const atRiskStudents = useMemo(() => myGrades.filter(g => g.score < 70), [myGrades]);

	function exportCSV() {
		const rows = [['Student', 'Course', 'Grade', 'Score'], ...myGrades.map(g => [g.student, g.course, g.grade, String(g.score)])];
		const csv = rows.map(r => r.map(x => `"${x}"`).join(',')).join('\n');
		const blob = new Blob([csv], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url; a.download = `performance.csv`;
		a.click();
	}

	if (!faculty) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-background animate-fade-in">
				<div className="text-center">
					<h2 className="text-3xl font-bold mb-2 text-destructive">Faculty Profile Not Found</h2>
					<p className="text-muted-foreground mb-4">Your user account is not linked to a faculty profile. Please contact the administrator or ensure your email matches a faculty record.</p>
				</div>
			</div>
		);
	}

		return (
			<div className="min-h-screen bg-background animate-fade-in">
				<header className="py-10 text-center bg-gradient-to-r from-primary to-secondary border-b shadow-lg">
					<h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg">Performance Analytics</h1>
					<div className="text-lg text-white/90">Analyze student performance in your courses</div>
				</header>
				<div className="container py-10 space-y-10">
					{/* Analytics */}
					   <div className="w-full overflow-x-auto mb-6">
						   <div className="grid grid-cols-2 md:grid-cols-7 gap-6 min-w-[900px]">
						   <Card className="bg-gradient-to-br from-primary/80 to-secondary/80 text-white shadow-xl">
							   <CardContent className="py-6 flex flex-col items-center">
								   <div className="text-3xl font-bold">{total}</div>
								   <div className="text-sm mt-1">Total Records</div>
							   </CardContent>
						   </Card>
						   <Card className="bg-gradient-to-br from-green-500/80 to-green-700/80 text-white shadow-xl">
							   <CardContent className="py-6 flex flex-col items-center">
								   <div className="text-3xl font-bold">{avgScore}</div>
								   <div className="text-sm mt-1">Average Score</div>
							   </CardContent>
						   </Card>
						   {/* Grade A */}
						   <Card className="bg-gradient-to-br from-green-400/80 to-green-600/80 text-white shadow-xl">
							   <CardContent className="py-6 flex flex-col items-center">
								   <div className="text-3xl font-bold">{gradeCounts[0].count}</div>
								   <div className="text-sm mt-1">Grade A</div>
							   </CardContent>
						   </Card>
						   {/* Grade B */}
						   <Card className="bg-gradient-to-br from-yellow-400/80 to-yellow-600/80 text-white shadow-xl">
							   <CardContent className="py-6 flex flex-col items-center">
								   <div className="text-3xl font-bold">{gradeCounts[1].count}</div>
								   <div className="text-sm mt-1">Grade B</div>
							   </CardContent>
						   </Card>
						   {/* Grade C */}
						   <Card className="bg-gradient-to-br from-orange-400/80 to-orange-600/80 text-white shadow-xl">
							   <CardContent className="py-6 flex flex-col items-center">
								   <div className="text-3xl font-bold">{gradeCounts[2].count}</div>
								   <div className="text-sm mt-1">Grade C</div>
							   </CardContent>
						   </Card>
						   {/* Grade D */}
						   <Card className="bg-gradient-to-br from-red-400/80 to-red-600/80 text-white shadow-xl">
							   <CardContent className="py-6 flex flex-col items-center">
								   <div className="text-3xl font-bold">{gradeCounts[3].count}</div>
								   <div className="text-sm mt-1">Grade D</div>
							   </CardContent>
						   </Card>
						   {/* Grade F */}
						   <Card className="bg-gradient-to-br from-gray-400/80 to-gray-600/80 text-white shadow-xl">
							   <CardContent className="py-6 flex flex-col items-center">
								   <div className="text-3xl font-bold">{gradeCounts[4].count}</div>
								   <div className="text-sm mt-1">Grade F</div>
							   </CardContent>
						   </Card>
						   </div>
					   </div>

					{/* Predictive Analytics */}
					<Card className="max-w-4xl mx-auto mb-6 animate-fade-in border-2 border-blue-400">
						<CardHeader className="flex flex-row items-center gap-2">
							<TrendingUp className="text-blue-500" />
							<CardTitle>Predictive Analytics</CardTitle>
							<CardDescription>Forecasted grade distribution and at-risk students</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="mb-4">
								<div className="font-semibold mb-1">Forecasted Grade Distribution (next term):</div>
								<table className="w-full text-sm border rounded">
									<thead>
										<tr className="bg-blue-50">
											<th className="py-1 px-2 text-left">Student</th>
											<th className="py-1 px-2 text-left">Current Grade</th>
											<th className="py-1 px-2 text-left">Predicted Grade</th>
										</tr>
									</thead>
									<tbody>
										{forecastGradeDistribution.map((g, i) => (
											<tr key={i} className="border-t">
												<td className="py-1 px-2">{g.student}</td>
												<td className="py-1 px-2">{g.grade}</td>
												<td className="py-1 px-2 font-bold {g.predictedGrade !== g.grade ? 'text-red-500' : ''}">{g.predictedGrade}</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
							<div>
								<div className="font-semibold mb-1 flex items-center gap-1"><AlertTriangle className="text-yellow-500 w-4 h-4" /> At-Risk Students (score &lt; 70):</div>
								{atRiskStudents.length === 0 ? (
									<div className="text-muted-foreground">No students at risk.</div>
								) : (
									<ul className="list-disc pl-5">
										{atRiskStudents.map((g, i) => (
											<li key={i} className="text-red-600">{g.student} ({g.course}) - Score: {g.score}</li>
										))}
									</ul>
								)}
							</div>
						</CardContent>
					</Card>
						{/* Search, filter, export */}
						<Card className="max-w-4xl mx-auto mb-6 animate-fade-in">
							<CardContent className="flex flex-col md:flex-row md:items-center gap-4">
								<input
									type="text"
									className="border rounded px-3 py-2 flex-1"
									placeholder="Search by student name..."
									value={search}
									onChange={e => setSearch(e.target.value)}
									aria-label="Search grades"
								/>
								<select
									className="border rounded px-3 py-2"
									value={filter}
									onChange={e => setFilter(e.target.value as 'all' | 'A' | 'B' | 'C' | 'D' | 'F')}
									aria-label="Filter by grade"
								>
									<option value="all">All</option>
									<option value="A">A</option>
									<option value="B">B</option>
									<option value="C">C</option>
									<option value="D">D</option>
									<option value="F">F</option>
								</select>
								<Button size="sm" variant="outline" onClick={exportCSV} disabled={myGrades.length === 0}>Export</Button>
							</CardContent>
						</Card>
				{/* Grades table */}
				<Card className="max-w-4xl mx-auto animate-fade-in">
					<CardHeader>
						<CardTitle>Student Performance</CardTitle>
						<CardDescription>List of grades and scores for your courses</CardDescription>
					</CardHeader>
					<CardContent>
						{myGrades.length === 0 ? (
							<div className="text-muted-foreground">No performance records found.</div>
						) : (
							<table className="w-full border rounded overflow-hidden text-sm">
								<thead>
									<tr className="bg-muted-foreground/10">
										<th className="py-2 px-2 text-left">Student</th>
										<th className="py-2 px-2 text-left">Course</th>
										<th className="py-2 px-2 text-left">Grade</th>
										<th className="py-2 px-2 text-left">Score</th>
									</tr>
								</thead>
								<tbody>
									{myGrades.map((g, i) => (
										<tr key={i} className="border-t">
											<td className="py-2 px-2">{g.student}</td>
											<td className="py-2 px-2">{g.course}</td>
											<td className="py-2 px-2">{g.grade}</td>
											<td className="py-2 px-2">{g.score}</td>
										</tr>
									))}
								</tbody>
							</table>
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	);
};

export default FacultyPerformance;
