import type { Mentee } from '../../store/useStore';

type DetailedActivity = {
	mentee: Mentee;
	activity: string;
	date: string;
};

// --- Advanced Response Templates Component ---
import React, { useMemo, useState } from 'react';
import { Lightbulb, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { ChartContainer } from '../../components/ui/chart';
import { LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useStore } from '../../store/useStore';

const responseTemplates = [
	{
		label: 'Encouragement',
		get: (mentee: Mentee) => `Hi ${mentee.name}, keep up the great work on your goals! Let me know if you need any support.`
	},
	{
		label: 'Deadline Reminder',
		get: (mentee: Mentee) => `Hi ${mentee.name}, just a reminder to check your upcoming goal deadlines. Let me know if you have any blockers.`
	},
	{
		label: 'Schedule 1:1',
		get: (mentee: Mentee) => `Hi ${mentee.name}, let's schedule a 1:1 meeting to discuss your progress and any challenges.`
	},
	{
		label: 'At-Risk Intervention',
		get: (mentee: Mentee) => `Hi ${mentee.name}, I've noticed some of your goals are pending. Let's connect soon to ensure you have the support you need.`
	},
	{
		label: 'Custom',
		get: (mentee: Mentee) => ''
	}
];

const AdvancedResponseTemplates: React.FC<{ mentee: Mentee }> = ({ mentee }) => {
	const [selected, setSelected] = React.useState(0);
	const [custom, setCustom] = React.useState('');
	const [copied, setCopied] = React.useState(false);
	const template = selected === responseTemplates.length - 1 ? custom : responseTemplates[selected].get(mentee);
	return (
		<div className="flex flex-col gap-2">
			<div className="flex gap-2 items-center">
				<select
					className="border rounded px-2 py-1 text-sm"
					value={selected}
					onChange={e => setSelected(Number(e.target.value))}
					aria-label="Select response template"
				>
					{responseTemplates.map((t, i) => (
						<option key={t.label} value={i}>{t.label}</option>
					))}
				</select>
				<Button size="sm" onClick={() => { navigator.clipboard.writeText(template); setCopied(true); setTimeout(() => setCopied(false), 1500); }} disabled={!template}>Copy</Button>
			</div>
			{selected === responseTemplates.length - 1 ? (
				<textarea
					className="border rounded px-2 py-1 w-full text-sm"
					placeholder="Write your custom response..."
					value={custom}
					onChange={e => setCustom(e.target.value)}
				/>
			) : (
				<div className="bg-muted-foreground/10 rounded px-2 py-1 text-sm">{template}</div>
			)}
			{copied && <div className="text-green-600 text-xs">Copied!</div>}
		</div>
	);
};


const FacultyMentorship: React.FC = () => {
		// UI state for enhancements
		const [notes, setNotes] = useState('');
		const [notesSaved, setNotesSaved] = useState(false);
		const [bulkMessage, setBulkMessage] = useState('');
		const [bulkSent, setBulkSent] = useState(false);
		const [search, setSearch] = useState('');
		const [filter, setFilter] = useState<'all' | 'in-progress' | 'completed' | 'pending'>('all');
		const [showGoals, setShowGoals] = useState<string | null>(null);
		const [detailedActivity, setDetailedActivity] = useState<DetailedActivity | null>(null);

		// Publications mock data and search state (must be here for render scope)
		const mockPublications = [
			{ title: 'Mentoring in Higher Education', journal: 'Journal of Mentorship', year: 2023 },
			{ title: 'Faculty Development and Research', journal: 'Academic Press', year: 2022 },
			{ title: 'Innovations in Teaching', journal: 'Education Today', year: 2024 }
		];
		const [publicationSearch, setPublicationSearch] = useState('');
		const publications = mockPublications; // Replace with real data if available
		const filteredPublications = React.useMemo(() => {
			if (!publicationSearch) return publications;
			return publications.filter(pub =>
				pub.title.toLowerCase().includes(publicationSearch.toLowerCase()) ||
				pub.journal.toLowerCase().includes(publicationSearch.toLowerCase())
			);
		}, [publicationSearch, publications]);

	const user = useStore(s => s.user);
	const facultyList = useStore(s => s.faculty);
	let mentees = useStore(s => s.mentees);

	// --- ALWAYS USE 15 MOCK MENTEES FOR ALL FEATURES ---
	const mockMentees = [
			{
				id: 'm1', studentId: 'S1001', name: 'Alice Johnson', email: 'alice.johnson@example.com', year: 2, department: 'Computer Science',
			skills: [ { name: 'Python', progress: 80 }, { name: 'React', progress: 60 } ],
			goals: [
				{ id: 'g1', title: 'Publish Paper', description: 'Publish a research paper in AI.', status: 'completed' as const, deadline: '2025-05-01' },
				{ id: 'g2', title: 'Internship', description: 'Complete a summer internship.', status: 'in-progress' as const, deadline: '2025-08-30' },
				{ id: 'g3', title: 'Hackathon', description: 'Participate in a hackathon.', status: 'pending' as const, deadline: '2025-09-15' }
			]
		},
			{
				id: 'm2', studentId: 'S1002', name: 'Bob Smith', email: 'bob.smith@example.com', year: 3, department: 'Computer Science',
			skills: [ { name: 'Java', progress: 70 }, { name: 'Algorithms', progress: 90 } ],
			goals: [
				{ id: 'g4', title: 'Algorithm Course', description: 'Complete advanced algorithms course.', status: 'completed' as const, deadline: '2025-04-15' },
				{ id: 'g5', title: 'Open Source', description: 'Contribute to open source.', status: 'in-progress' as const, deadline: '2025-10-01' }
			]
		},
			{
				id: 'm3', studentId: 'S1003', name: 'Carol Lee', email: 'carol.lee@example.com', year: 1, department: 'Computer Science',
			skills: [ { name: 'C++', progress: 50 }, { name: 'Math', progress: 75 } ],
			goals: [
				{ id: 'g6', title: 'Math Olympiad', description: 'Compete in Math Olympiad.', status: 'pending' as const, deadline: '2025-12-01' }
			]
		},
			{
				id: 'm4', studentId: 'S1004', name: 'David Kim', email: 'david.kim@example.com', year: 4, department: 'Computer Science',
			skills: [ { name: 'Machine Learning', progress: 85 }, { name: 'Python', progress: 90 } ],
			goals: [
				{ id: 'g7', title: 'ML Project', description: 'Build a machine learning project.', status: 'completed' as const, deadline: '2025-03-10' },
				{ id: 'g8', title: 'Conference', description: 'Attend a tech conference.', status: 'pending' as const, deadline: '2025-11-20' }
			]
		},
			{
				id: 'm5', studentId: 'S1005', name: 'Eva Green', email: 'eva.green@example.com', year: 2, department: 'Computer Science',
			skills: [ { name: 'UI/UX', progress: 60 }, { name: 'JavaScript', progress: 70 } ],
			goals: [
				{ id: 'g9', title: 'Portfolio', description: 'Create a design portfolio.', status: 'in-progress' as const, deadline: '2025-09-10' }
			]
		},
			{
				id: 'm6', studentId: 'S1006', name: 'Frank Moore', email: 'frank.moore@example.com', year: 3, department: 'Computer Science',
			skills: [ { name: 'Databases', progress: 80 }, { name: 'SQL', progress: 85 } ],
			goals: [
				{ id: 'g10', title: 'Database Project', description: 'Design a database system.', status: 'completed' as const, deadline: '2025-06-01' },
				{ id: 'g11', title: 'Certification', description: 'Get SQL certification.', status: 'pending' as const, deadline: '2025-10-15' }
			]
		},
			{
				id: 'm7', studentId: 'S1007', name: 'Grace Park', email: 'grace.park@example.com', year: 1, department: 'Computer Science',
			skills: [ { name: 'HTML', progress: 90 }, { name: 'CSS', progress: 80 } ],
			goals: [
				{ id: 'g12', title: 'Web Project', description: 'Build a personal website.', status: 'in-progress' as const, deadline: '2025-08-25' }
			]
		},
			{
				id: 'm8', studentId: 'S1008', name: 'Henry Adams', email: 'henry.adams@example.com', year: 2, department: 'Computer Science',
			skills: [ { name: 'Networking', progress: 60 }, { name: 'Linux', progress: 70 } ],
			goals: [
				{ id: 'g13', title: 'Network Lab', description: 'Complete networking lab.', status: 'pending' as const, deadline: '2025-09-30' }
			]
		},
			{
				id: 'm9', studentId: 'S1009', name: 'Ivy Chen', email: 'ivy.chen@example.com', year: 3, department: 'Computer Science',
			skills: [ { name: 'Data Science', progress: 75 }, { name: 'Python', progress: 80 } ],
			goals: [
				{ id: 'g14', title: 'Data Analysis', description: 'Analyze a real dataset.', status: 'completed' as const, deadline: '2025-07-01' },
				{ id: 'g15', title: 'Kaggle Competition', description: 'Join a Kaggle competition.', status: 'in-progress' as const, deadline: '2025-09-20' }
			]
		},
			{
				id: 'm10', studentId: 'S1010', name: 'Jack Lee', email: 'jack.lee@example.com', year: 4, department: 'Computer Science',
			skills: [ { name: 'Cloud', progress: 65 }, { name: 'DevOps', progress: 60 } ],
			goals: [
				{ id: 'g16', title: 'AWS Certification', description: 'Get AWS certified.', status: 'pending' as const, deadline: '2025-12-15' }
			]
		},
			{
				id: 'm11', studentId: 'S1011', name: 'Kathy Brown', email: 'kathy.brown@example.com', year: 2, department: 'Computer Science',
			skills: [ { name: 'JavaScript', progress: 85 }, { name: 'React', progress: 75 } ],
			goals: [
				{ id: 'g17', title: 'React App', description: 'Build a React application.', status: 'in-progress' as const, deadline: '2025-09-05' }
			]
		},
			{
				id: 'm12', studentId: 'S1012', name: 'Leo Turner', email: 'leo.turner@example.com', year: 1, department: 'Computer Science',
			skills: [ { name: 'Python', progress: 60 }, { name: 'Math', progress: 70 } ],
			goals: [
				{ id: 'g18', title: 'Math Competition', description: 'Participate in math competition.', status: 'pending' as const, deadline: '2025-10-10' }
			]
		},
			{
				id: 'm13', studentId: 'S1013', name: 'Mona Patel', email: 'mona.patel@example.com', year: 3, department: 'Computer Science',
			skills: [ { name: 'AI', progress: 80 }, { name: 'ML', progress: 85 } ],
			goals: [
				{ id: 'g19', title: 'AI Project', description: 'Develop an AI project.', status: 'completed' as const, deadline: '2025-05-20' },
				{ id: 'g20', title: 'ML Paper', description: 'Write an ML research paper.', status: 'pending' as const, deadline: '2025-11-01' }
			]
		},
			{
				id: 'm14', studentId: 'S1014', name: 'Nina Singh', email: 'nina.singh@example.com', year: 2, department: 'Computer Science',
			skills: [ { name: 'Cybersecurity', progress: 70 }, { name: 'Python', progress: 65 } ],
			goals: [
				{ id: 'g21', title: 'Security Audit', description: 'Perform a security audit.', status: 'in-progress' as const, deadline: '2025-09-25' }
			]
		},
			{
				id: 'm15', studentId: 'S1015', name: 'Oscar White', email: 'oscar.white@example.com', year: 4, department: 'Computer Science',
			skills: [ { name: 'C#', progress: 60 }, { name: 'Unity', progress: 70 } ],
			goals: [
				{ id: 'g22', title: 'Game Dev', description: 'Create a Unity game.', status: 'pending' as const, deadline: '2025-12-20' }
			]
		}
	];


	// Use mockMentees for all analytics/features
	mentees = mockMentees;

	// Find faculty profile for current user
	const faculty = useMemo(() => facultyList.find(f => f.email === user?.email), [facultyList, user]);
	// Use all 15 mentees for all features (no department filter)
	let myMentees = useMemo(() => mentees, [mentees]);
	// Search
	if (search) {
		myMentees = myMentees.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.email.toLowerCase().includes(search.toLowerCase()));
	}
	// Filter by goal status
	if (filter !== 'all') {
		myMentees = myMentees.filter(m => m.goals.some(g => g.status === filter));
	}

	// Analytics
	const total = myMentees.length;
	const completedGoals = myMentees.reduce((acc, m) => acc + m.goals.filter(g => g.status === 'completed').length, 0);
	const inProgressGoals = myMentees.reduce((acc, m) => acc + m.goals.filter(g => g.status === 'in-progress').length, 0);
	const pendingGoals = myMentees.reduce((acc, m) => acc + m.goals.filter(g => g.status === 'pending').length, 0);

	// Mentorship Impact Score (simple aggregate: completed*2 + inProgress - pending)
	const mentorshipImpactScore = completedGoals * 2 + inProgressGoals - pendingGoals;

	// At-risk mentee detection (pending >2 or no completed goals in 3+ months)
	const now = new Date();
	const atRiskMentees = myMentees.filter(m => {
		const pending = m.goals.filter(g => g.status === 'pending').length;
		const recentCompleted = m.goals.some(g => {
			if (g.status !== 'completed' || !g.deadline) return false;
			const d = new Date(g.deadline);
			return (now.getTime() - d.getTime()) < 90 * 24 * 60 * 60 * 1000; // 90 days
		});
		return pending > 2 || !recentCompleted;
	});

	// Mentee progress trend (for chart)
	const menteeProgressTrend = useMemo(() => {
		const now = new Date();
		const months: { month: string; completed: number }[] = [];
		for (let i = 11; i >= 0; i--) {
			const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
			const label = d.toLocaleString('default', { month: 'short', year: '2-digit' });
			months.push({ month: label, completed: 0 });
		}
		myMentees.forEach(m => {
			m.goals.forEach(g => {
				if (g.status === 'completed') {
					const date = g.deadline ? new Date(g.deadline) : new Date();
					const idx = months.findIndex(mo => date.toLocaleString('default', { month: 'short', year: '2-digit' }) === mo.month);
					if (idx !== -1) months[idx].completed += 1;
				}
			});
		});
		return months;
	}, [myMentees]);

	// Smart mentorship recommendations (simple AI logic)
	const departmentSkillTrends = useMemo(() => {
		const skillCounts: Record<string, number> = {};
		mentees.forEach(m => {
			m.skills.forEach(s => { skillCounts[s.name] = (skillCounts[s.name] || 0) + 1; });
			m.goals.forEach(g => { skillCounts[g.title] = (skillCounts[g.title] || 0) + 1; });
		});
		return Object.entries(skillCounts)
			.sort((a, b) => b[1] - a[1])
			.slice(0, 5)
			.map(([name]) => name);
	}, [mentees]);

	const menteeRecommendations = useMemo(() => {
		return myMentees.map(m => {
			const menteeSkillNames = m.skills.map(s => s.name);
			const menteeGoalTitles = m.goals.map(g => g.title);
			const suggestions = departmentSkillTrends.filter(trend =>
				!menteeSkillNames.includes(trend) && !menteeGoalTitles.includes(trend)
			);
			// Add isAtRisk property for UI
			const isAtRisk = atRiskMentees.some(r => r.id === m.id);
			return { menteeId: m.id, suggestions, isAtRisk };
		});
	}, [myMentees, departmentSkillTrends, atRiskMentees]);

			return (
								 <div className="min-h-screen bg-background animate-fade-in">
										 <header className="py-10 text-center bg-gradient-to-r from-primary to-secondary border-b shadow-lg">
												 <h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg">Mentorship</h1>
												 <div className="text-lg text-white/90">Manage and track your mentees' progress</div>
										 </header>
										 <div className="container py-10 space-y-10">
												 {/* ORCID & Google Scholar Integration Card */}
								{/* Publications Integration Card with Search & Export */}
								<Card className="w-full max-w-6xl mx-auto mb-10 p-0 animate-fade-in border-2 border-blue-400 shadow-xl">
									<CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-r from-blue-500/80 to-cyan-400/80 rounded-t">
										<div className="flex flex-col md:flex-row md:items-center gap-2 w-full">
											<div className="flex flex-col md:flex-row md:items-center gap-2 flex-1">
												<span className="text-2xl font-bold text-white">ORCID & Google Scholar Integration</span>
												<span className="text-xs text-white/80 font-medium ml-2">Import publications from external profiles (coming soon)</span>
											</div>
											<div className="flex flex-col md:flex-row md:items-center gap-2 mt-2 md:mt-0">
												<Button size="sm" variant="secondary" className="bg-white text-blue-700 font-semibold" onClick={() => alert('ORCID integration coming soon!')}>Connect ORCID</Button>
												<Button size="sm" variant="secondary" className="bg-white text-green-700 font-semibold" onClick={() => alert('Google Scholar integration coming soon!')}>Connect Google Scholar</Button>
												<Button size="sm" variant="outline" className="border-blue-500 text-blue-700 font-semibold" onClick={() => alert('Add publication coming soon!')}>Add Publication</Button>
												<Button size="sm" variant="outline" className="border-gray-400 text-gray-700 font-semibold" onClick={() => {
													// Export filtered publications to CSV
													const headers = ['Title', 'Journal', 'Year'];
													const rows = filteredPublications.map(pub => [pub.title, pub.journal, pub.year]);
													const csv = [headers, ...rows].map(r => r.map(x => '"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\r\n');
													const blob = new Blob([csv], { type: 'text/csv' });
													const url = URL.createObjectURL(blob);
													const a = document.createElement('a');
													a.href = url;
													a.download = 'publications.csv';
													document.body.appendChild(a);
													a.click();
													setTimeout(() => {
														document.body.removeChild(a);
														URL.revokeObjectURL(url);
													}, 100);
												}}>Export</Button>
											</div>
										</div>
									</CardHeader>
									<CardContent className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-white rounded-b">
										<input
											type="text"
											className="border rounded px-3 py-2 flex-1 min-w-[200px]"
											placeholder="Search by title or journal..."
											aria-label="Search publications"
											value={publicationSearch}
											onChange={e => setPublicationSearch(e.target.value)}
										/>
										<div className="flex gap-2 mt-2 md:mt-0">
											<Button size="sm" variant="secondary" className="bg-blue-100 text-blue-700 font-semibold" onClick={() => setPublicationSearch('')}>All</Button>
											{/* Add more filter tabs as needed */}
										</div>
									</CardContent>
									<CardContent className="bg-white">
										<div className="overflow-x-auto">
											<table className="min-w-full text-sm border">
												<thead>
													<tr className="bg-blue-50">
														<th className="px-3 py-2 border">Title</th>
														<th className="px-3 py-2 border">Journal</th>
														<th className="px-3 py-2 border">Year</th>
													</tr>
												</thead>
												<tbody>
													{filteredPublications.length === 0 ? (
														<tr><td colSpan={3} className="text-center py-2">No publications found.</td></tr>
													) : (
														filteredPublications.map((pub, idx) => (
															<tr key={idx}>
																<td className="px-3 py-2 border">{pub.title}</td>
																<td className="px-3 py-2 border">{pub.journal}</td>
																<td className="px-3 py-2 border">{pub.year}</td>
															</tr>
														))
													)}
												</tbody>
											</table>
										</div>
									</CardContent>
								</Card>
							{/* Real-Time Chat & Announcements */}
							<Card className="max-w-4xl mx-auto mb-6 animate-fade-in border-2 border-green-400">
								<CardHeader className="flex flex-row items-center gap-2">
									<MessageCircle className="text-green-500" />
									<CardTitle>Mentorship Chat & Announcements</CardTitle>
									<CardDescription>Communicate with mentees in real time</CardDescription>
								</CardHeader>
								<CardContent>
									<div className="flex flex-col md:flex-row gap-6">
										{/* Chat panel (mocked) */}
										<div className="flex-1">
											<div className="font-semibold mb-1">Live Chat</div>
											<div className="h-24 bg-muted-foreground/10 rounded p-2 mb-2 overflow-y-auto text-xs">[Chat messages will appear here]</div>
											<input type="text" className="border rounded px-2 py-1 w-full text-xs" placeholder="Type a message... (real-time coming soon)" disabled />
										</div>
										{/* Announcements panel (mocked) */}
										<div className="flex-1">
											<div className="font-semibold mb-1">Announcements</div>
											<ul className="h-24 bg-muted-foreground/10 rounded p-2 overflow-y-auto text-xs divide-y">
												{/* Replace with real mentorship announcements */}
												<li className="py-1 flex justify-between"><span>Welcome to mentorship!</span><span className="text-muted-foreground ml-2">2025-08-01</span></li>
												<li className="py-1 flex justify-between"><span>Goal review meeting next week</span><span className="text-muted-foreground ml-2">2025-08-08</span></li>
											</ul>
										</div>
									</div>
								{/* End of CardContent for Mentorship Chat & Announcements */}
								</CardContent>
							</Card>

											{/* Export Data & Recent Activity Feed */}
											<div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-6 mb-10 animate-fade-in">
											  {/* Export Data (CSV) button removed as requested */}
											  <Card className="flex-1 border-2 border-gray-300">
									<CardHeader>
										<CardTitle>Recent Activity</CardTitle>
										<CardDescription>Latest mentorship events</CardDescription>
									</CardHeader>
									<CardContent>
																			<ul className="divide-y">
																				{((myMentees.length > 0 ? myMentees : mockMentees).slice(0, 5)).map((m, idx) => {
																					const lastGoal = m.goals[m.goals.length - 1];
																					let activity = '';
																					const date = lastGoal?.deadline || '2025-08-01';
																					if (lastGoal?.status === 'completed') activity = `Completed goal: ${lastGoal.title}`;
																					else if (lastGoal?.status === 'in-progress') activity = `Progressed on: ${lastGoal.title}`;
																					else if (lastGoal?.status === 'pending') activity = `New goal: ${lastGoal.title}`;
																					else activity = 'Updated profile';
																					return (
																																		<li key={m.id} className="py-2 flex justify-between items-center gap-2">
																																			<span>{m.name}: {activity}</span>
																																			<span className="text-xs text-muted-foreground ml-2">{date}</span>
																																			<div className="flex gap-1">
																																				<Button size="sm" variant="outline" onClick={() => setShowGoals(m.id)}>View Goals</Button>
																																				<Button size="sm" variant="secondary" onClick={() => setDetailedActivity({ mentee: m, activity, date })}>View Details</Button>
																																			</div>
																																		</li>
																				);
																			})}
																			</ul>
	
	{/* Detailed Activity Modal */}
	{detailedActivity && (
		<Card className="max-w-md mx-auto animate-fade-in">
			<CardHeader>
				<CardTitle>Activity Details</CardTitle>
				<CardDescription>Recent event for {detailedActivity.mentee.name}</CardDescription>
			</CardHeader>
			<CardContent>
				<div className="mb-2"><span className="font-semibold">Activity:</span> {detailedActivity.activity}</div>
				<div className="mb-2"><span className="font-semibold">Date:</span> {detailedActivity.date}</div>
				<div className="mb-2"><span className="font-semibold">Email:</span> {detailedActivity.mentee.email}</div>
				<div className="mb-2"><span className="font-semibold">Year:</span> {detailedActivity.mentee.year}</div>
				<div className="mb-2"><span className="font-semibold">Skills:</span> {detailedActivity.mentee.skills.map((s) => s.name).join(', ')}</div>
				<div className="mb-2"><span className="font-semibold">Goals:</span> {detailedActivity.mentee.goals.map((g) => g.title).join(', ')}</div>
				<div className="flex justify-end mt-4">
					<Button size="sm" variant="outline" onClick={() => setDetailedActivity(null)}>Close</Button>
				</div>
			</CardContent>
		</Card>
	)}
									</CardContent>
								</Card>
							</div>
							{/* Smart Recommendations */}
					<Card className="max-w-4xl mx-auto mb-6 animate-fade-in border-2 border-blue-400">
						<CardHeader className="flex flex-row items-center gap-2">
							<Lightbulb className="text-yellow-400" />
							<CardTitle>Smart Recommendations</CardTitle>
							<CardDescription>Personalized suggestions and at-risk flags</CardDescription>
						</CardHeader>
						<CardContent>
							<ul className="divide-y">
								{(myMentees.length === 0 ? mockMentees : myMentees).map((m, i) => {
									const rec = menteeRecommendations.find(r => r.menteeId === m.id);
									return (
										<li key={m.id} className={`py-2 ${rec?.isAtRisk ? 'bg-red-50' : ''}`}>
											<span className="font-medium">{m.name}:</span>{' '}
											{rec && rec.suggestions.length > 0 ? (
												<span className="text-blue-700 ml-2">{rec.suggestions.join(', ')}</span>
											) : (
												<span className="text-muted-foreground ml-2">No new suggestions</span>
											)}
											{rec?.isAtRisk && <span className="ml-2 text-xs text-red-600 font-bold">At Risk</span>}
										</li>
									);
								})}
							</ul>
						</CardContent>
					</Card>
						{/* Analytics & Advanced Insights */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-6">
							<div className="grid grid-cols-2 gap-6">
								<Card className="bg-gradient-to-br from-primary/80 to-secondary/80 text-white shadow-xl">
									<CardContent className="py-6 flex flex-col items-center">
										<div className="text-3xl font-bold">{total}</div>
										<div className="text-sm mt-1">Total Mentees</div>
									</CardContent>
								</Card>
								<Card className="bg-gradient-to-br from-green-500/80 to-green-700/80 text-white shadow-xl">
									<CardContent className="py-6 flex flex-col items-center">
										<div className="text-3xl font-bold">{completedGoals}</div>
										<div className="text-sm mt-1">Completed Goals</div>
									</CardContent>
								</Card>
								<Card className="bg-gradient-to-br from-yellow-400/80 to-yellow-600/80 text-white shadow-xl">
									<CardContent className="py-6 flex flex-col items-center">
										<div className="text-3xl font-bold">{inProgressGoals}</div>
										<div className="text-sm mt-1">In Progress</div>
									</CardContent>
								</Card>
								<Card className="bg-gradient-to-br from-pink-500/80 to-pink-700/80 text-white shadow-xl">
									<CardContent className="py-6 flex flex-col items-center">
										<div className="text-3xl font-bold">{pendingGoals}</div>
										<div className="text-sm mt-1">Pending Goals</div>
									</CardContent>
								</Card>
							</div>
							<div className="flex flex-col gap-6">
								<Card className="border-2 border-cyan-400">
									<CardHeader>
										<CardTitle>Mentorship Impact Score</CardTitle>
										<CardDescription>Aggregate score based on mentee progress</CardDescription>
									</CardHeader>
									<CardContent>
										<div className="text-2xl font-bold text-cyan-700">{mentorshipImpactScore}</div>
									</CardContent>
								</Card>
								<Card className="border-2 border-red-400">
									<CardHeader>
										<CardTitle>Mentees At Risk</CardTitle>
										<CardDescription>Flagged for intervention</CardDescription>
									</CardHeader>
									<CardContent>
										{atRiskMentees.length === 0 ? (
											<div className="text-muted-foreground">No mentees at risk.</div>
										) : (
											<ul className="list-disc pl-5 text-sm">
												{atRiskMentees.map(m => (
													<li key={m.id}><span className="font-medium text-red-700">{m.name}</span> <span className="text-xs">({m.email})</span></li>
												))}
											</ul>
										)} 
									</CardContent>
								</Card>
							</div>
						</div>
						{/* Mentee Progress Trend Chart */}
						<Card className="max-w-4xl mx-auto mb-6 animate-fade-in border-2 border-blue-400">
							<CardHeader className="flex flex-row items-center gap-2">
								<span className="text-blue-500"><svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" d="M3 17l6-6 4 4 8-8"/><circle cx="3" cy="17" r="1.5" fill="currentColor"/><circle cx="9" cy="11" r="1.5" fill="currentColor"/><circle cx="13" cy="15" r="1.5" fill="currentColor"/><circle cx="21" cy="7" r="1.5" fill="currentColor"/></svg></span>
								<CardTitle>Mentee Progress Trend</CardTitle>
								<CardDescription>Goal status by month (last 12 months)</CardDescription>
							</CardHeader>
							<CardContent>
								<ChartContainer config={{ completed: { color: '#2563eb', label: 'Completed' }, inProgress: { color: '#facc15', label: 'In Progress' }, pending: { color: '#f472b6', label: 'Pending' } }} style={{ height: 220 }}>
									<ReLineChart data={menteeProgressTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
										<CartesianGrid strokeDasharray="3 3" />
										<XAxis dataKey="month" />
										<YAxis allowDecimals={false} />
										<Tooltip />
										<Line type="monotone" dataKey="completed" stroke="#2563eb" strokeWidth={2} dot={true} isAnimationActive />
										<Line type="monotone" dataKey="inProgress" stroke="#facc15" strokeWidth={2} dot={true} isAnimationActive />
										<Line type="monotone" dataKey="pending" stroke="#f472b6" strokeWidth={2} dot={true} isAnimationActive />
									</ReLineChart>
								</ChartContainer>
							</CardContent>
						</Card>
				{/* Search, filter */}
				<Card className="max-w-4xl mx-auto mb-6 animate-fade-in">
					<CardContent className="flex flex-col md:flex-row md:items-center gap-4">
						<input
							type="text"
							className="border rounded px-3 py-2 flex-1"
							placeholder="Search by name or email..."
							value={search}
							onChange={e => setSearch(e.target.value)}
							aria-label="Search mentees"
						/>
						<select
							className="border rounded px-3 py-2"
							value={filter}
							onChange={e => setFilter(e.target.value as 'all' | 'in-progress' | 'completed' | 'pending')}
							aria-label="Filter by goal status"
						>
							<option value="all">All</option>
							<option value="in-progress">In Progress</option>
							<option value="completed">Completed</option>
							<option value="pending">Pending</option>
						</select>
					</CardContent>
				</Card>
				{/* Goal Completion Rate Table */}
				<Card className="max-w-4xl mx-auto mb-6 animate-fade-in border-2 border-cyan-400">
					<CardHeader>
						<CardTitle>Goal Completion Rate</CardTitle>
						<CardDescription>Percentage of completed goals per mentee</CardDescription>
					</CardHeader>
					<CardContent>
						<table className="w-full border rounded overflow-hidden text-sm">
							<thead>
								<tr className="bg-muted-foreground/10">
									<th className="py-2 px-2 text-left">Name</th>
									<th className="py-2 px-2 text-left">Completion Rate</th>
								</tr>
							</thead>
							<tbody>
								{myMentees.map(m => {
									const totalGoals = m.goals.length;
									const completed = m.goals.filter(g => g.status === 'completed').length;
									const rate = totalGoals === 0 ? 0 : Math.round((completed / totalGoals) * 100);
									return (
										<tr key={m.id} className="border-t">
											<td className="py-2 px-2">{m.name}</td>
											<td className="py-2 px-2">
												<span className={`font-bold ${rate >= 80 ? 'text-green-600' : rate >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>{rate}%</span>
											</td>
										</tr>
									);
								})}
							</tbody>
						</table>
					</CardContent>
				</Card>

				{/* Mentees table */}
				<Card className="max-w-4xl mx-auto animate-fade-in">
					<CardHeader>
						<CardTitle>My Mentees</CardTitle>
						<CardDescription>List of your mentees and their progress</CardDescription>
					</CardHeader>
					<CardContent>
																		{/* Always show mentees table, fallback to mockMentees if empty */}
																		<table className="w-full border rounded overflow-hidden text-sm">
																			<thead>
																				<tr className="bg-muted-foreground/10">
																					<th className="py-2 px-2 text-left">Name</th>
																					<th className="py-2 px-2 text-left">Email</th>
																					<th className="py-2 px-2 text-left">Year</th>
																					<th className="py-2 px-2 text-left">Skills</th>
																					<th className="py-2 px-2 text-left">Goals</th>
																					<th className="py-2 px-2 text-left">Action</th>
																				</tr>
																			</thead>
																			<tbody>
																				{(myMentees.length > 0 ? myMentees : mockMentees).map((m, i) => (
																					<tr key={i} className="border-t">
																						<td className="py-2 px-2">{m.name}</td>
																						<td className="py-2 px-2">{m.email}</td>
																						<td className="py-2 px-2">{m.year}</td>
																						<td className="py-2 px-2">
																							{m.skills.map(s => (
																								<span key={s.name} className="inline-block bg-muted-foreground/10 rounded px-2 py-1 mr-1 text-xs">{s.name} ({s.progress}%)</span>
																							))}
																						</td>
																						<td className="py-2 px-2">
																							{m.goals.length}
																							<div className="mt-1 space-y-1">
																								{m.goals.map(g => (
																									<div key={g.id} className="mb-1">
																										<span className="text-xs font-medium">{g.title}</span>
																										<Progress value={g.status === 'completed' ? 100 : g.status === 'in-progress' ? 50 : 0} className="h-2 mt-1" />
																										<span className="text-xs ml-2">{g.status}</span>
																									</div>
																								))}
																							</div>
																						</td>
																						<td className="py-2 px-2">
																							<Button size="sm" variant="outline" onClick={() => setShowGoals(m.id)}>View Goals</Button>
																						</td>
																					</tr>
																				))}
																			</tbody>
																		</table>
												{/* --- Collaborative Notes --- */}
												<div className="mt-8 mb-6 p-4 border-2 border-cyan-400 rounded-lg bg-background animate-fade-in">
													<div className="font-bold mb-2 text-cyan-700">Collaborative Notes</div>
													<textarea
														className="border rounded px-3 py-2 w-full min-h-[60px]"
														placeholder="Write shared notes here..."
														value={notes}
														onChange={e => setNotes(e.target.value)}
														aria-label="Collaborative notes"
													/>
													<div className="flex justify-end mt-2">
														<Button size="sm" onClick={() => { setNotesSaved(true); setTimeout(() => setNotesSaved(false), 2000); }} disabled={!notes}>Save</Button>
													</div>
													{notesSaved && <div className="text-green-600 mt-2">Notes saved! </div>}
												</div>
												{/* --- Bulk Messaging --- */}
												<div className="mb-6 p-4 border-2 border-orange-400 rounded-lg bg-background animate-fade-in">
													<div className="font-bold mb-2 text-orange-700">Bulk Messaging</div>
													<div className="flex flex-col md:flex-row gap-4 items-center">
														<input
															type="text"
															className="border rounded px-3 py-2 flex-1"
															placeholder="Type your message... "
															value={bulkMessage}
															onChange={e => setBulkMessage(e.target.value)}
															aria-label="Bulk message"
														/>
														<Button size="sm" onClick={() => { setBulkSent(true); setTimeout(() => setBulkSent(false), 2000); setBulkMessage(''); }} disabled={!bulkMessage}>Send</Button>
													</div>
													{bulkSent && <div className="text-green-600 mt-2">Message sent to all mentees! </div>}
												</div>
					</CardContent>
				</Card>
				{/* Goals modal */}
								{showGoals && (
									<Card className="max-w-lg mx-auto animate-fade-in">
										<CardHeader>
											<CardTitle>Mentee Goals</CardTitle>
											<CardDescription>Progress and status of goals, with actionable recommendations</CardDescription>
										</CardHeader>
										<CardContent>
																				{(() => {
																				// Always find mentee from full mockMentees array to avoid 404 when filtered out
																				const mentee = mockMentees.find(m => m.id === showGoals);
																				if (!mentee) return <div className="text-muted-foreground">Mentee not found.</div>;
																				const rec = menteeRecommendations.find(r => r.menteeId === mentee.id);
																			// --- Mentee Goals List ---
																			return (
																				<>
																					<ul className="divide-y mb-4">
																						{mentee.goals.map(g => (
																							<li key={g.id} className="py-2 flex flex-col gap-1">
																								<div className="flex justify-between items-center">
																									<span className="font-medium">{g.title}</span>
																									<span className="text-xs text-muted-foreground">{g.status}</span>
																								</div>
																								<div className="text-xs">{g.description}</div>
																								<div className="text-xs text-muted-foreground">Deadline: {g.deadline}</div>
																								<Progress value={g.status === 'completed' ? 100 : g.status === 'in-progress' ? 50 : 0} className="h-2 mt-1" />
																							</li>
																					))}
																				</ul>

																				{/* --- Advanced Response Templates & Interventions --- */}
																				<div className="mt-4 mb-2 p-3 rounded border border-green-300 bg-green-50">
																					<div className="font-semibold mb-1 text-green-700">Quick Response Templates</div>
																												<AdvancedResponseTemplates mentee={mentee} />
																				</div>

																				{/* --- Actionable Recommendations --- */}
																				<div className="mt-2 p-3 rounded border border-blue-300 bg-blue-50">
																					<div className="font-semibold mb-1 text-blue-700">Actionable Recommendations</div>
																					{rec && rec.suggestions.length > 0 ? (
																						<ul className="list-disc pl-5 text-sm">
																							{rec.suggestions.map((s, i) => <li key={i}>{s}</li>)}
																						</ul>
																					) : (
																						<div className="text-muted-foreground text-sm">No new recommendations for this mentee.</div>
																					)}
																				</div>
																			</>

												);
											})()}
											<div className="flex justify-end mt-4">
												<Button size="sm" variant="outline" onClick={() => setShowGoals(null)}>Close</Button>
											</div>
										</CardContent>
									</Card>
								)}
			</div>
		</div>
	);
};

export default FacultyMentorship;
