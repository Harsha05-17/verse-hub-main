
import React, { useState, useMemo, useEffect } from 'react';
import { Smile, Meh, Frown, TrendingUp, Users, UserCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Skeleton } from '../../components/ui/skeleton';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { ChartContainer } from '../../components/ui/chart';
import {
	LineChart, Line, XAxis, YAxis, Tooltip as ChartTooltip, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { StatsCard } from '../../components/ui/stats-card';
import { useStore } from '../../store/useStore';

// Helper: Generate AI-powered suggested reply
function getSuggestedReply(comment: string, sentiment: string) {
	if (sentiment === 'positive') return 'Thank you for your positive feedback! We appreciate your support.';
	if (sentiment === 'neutral') return 'Thank you for your feedback. We will consider your suggestions.';
	if (comment.toLowerCase().includes('examples')) return 'Thank you for your suggestion. We will add more examples in future sessions.';
	if (comment.toLowerCase().includes('boring')) return 'Thank you for your honesty. We will work to make the class more engaging.';
	if (comment.toLowerCase().includes('confusing')) return 'Thank you for letting us know. We will clarify confusing sections and encourage questions.';
	return 'Thank you for your feedback. We will work to improve your experience.';
}

// Simple AI-powered sentiment analysis
function analyzeSentiment(comment: string): 'positive' | 'neutral' | 'negative' {
	const positiveWords = ['great', 'good', 'excellent', 'love', 'helpful', 'amazing', 'fantastic', 'enjoyed', 'clear', 'well', 'thank'];
	const negativeWords = ['bad', 'poor', 'confusing', 'boring', 'slow', 'fast', 'difficult', 'hard', 'hate', 'problem', 'issue'];
	const text = comment.toLowerCase();
	let score = 0;
	positiveWords.forEach(word => { if (text.includes(word)) score++; });
	negativeWords.forEach(word => { if (text.includes(word)) score--; });
	if (score > 0) return 'positive';
	if (score < 0) return 'negative';
	return 'neutral';
}

// Utility to get initials from a name
function getInitials(name: string) {
	return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

// Mock feedback data (replace with real API/store in production)
import { mockCourses } from '../faculty/MyCourses';
const mockFeedback = [
	...mockCourses.flatMap((course, cIdx) =>
		Array.from({ length: 5 }).map((_, fIdx) => ({
			id: `auto-${cIdx + 1}-${fIdx + 1}`,
			student: fIdx % 2 === 0 ? 'Anonymous' : `Student ${cIdx + 1}-${fIdx + 1}`,
			course: course.name,
			date: `2025-08-${((fIdx + 1 + cIdx * 5) % 28 + 1).toString().padStart(2, '0')}`,
			rating: 5 - (fIdx % 5),
			comment: `Sample feedback ${fIdx + 1} for ${course.name}. ${fIdx === 0 ? 'Great teaching style!' : fIdx === 1 ? 'Needs more examples.' : fIdx === 2 ? 'Sometimes confusing.' : fIdx === 3 ? 'Very helpful.' : 'Enjoyed the class.'}`,
			status: fIdx % 3 === 0 ? 'reviewed' : 'pending',
			response: fIdx % 3 === 0 ? 'Thank you!' : '',
			anonymous: fIdx % 2 === 0,
		}))
	),
];

const FacultyFeedback: React.FC = () => {

	// Top keywords (simple word frequency, positive/negative)

	// --- Analytics/stat/keyword code (after all memo variables) ---
	// Feedback trend over time (by date)




	// State and hooks
	const [loading, setLoading] = useState(true);
	const [showAddModal, setShowAddModal] = useState(false);
	const [newFeedback, setNewFeedback] = useState({
	  student: '',
	  course: '',
	  date: '',
	  rating: 5,
	  comment: '',
	  anonymous: false,
	});
	useEffect(() => {
		const t = setTimeout(() => setLoading(false), 800);
		return () => clearTimeout(t);
	}, []);
	const [bulkReply, setBulkReply] = useState('');
	const [showBulkReply, setShowBulkReply] = useState(false);
	const [page, setPage] = useState(1);
	const [pageSize, setPageSize] = useState(5);
	const [selectedFeedback, setSelectedFeedback] = useState<(typeof mockFeedback)[number] | null>(null);
	const user = useStore(s => s.user);
	const facultyList = useStore(s => s.faculty);
	const courses = useStore(s => s.courses);
	const [search, setSearch] = useState('');
	const [filter, setFilter] = useState<'all' | 'pending' | 'reviewed'>('all');
	const [courseFilter, setCourseFilter] = useState<string>('all');
	const [sentimentFilter, setSentimentFilter] = useState<'all' | 'positive' | 'neutral' | 'negative'>('all');
	const [ratingFilter, setRatingFilter] = useState<number | 'all'>('all');
	const [dateRange, setDateRange] = useState<{from: string, to: string}>({from: '', to: ''});
	const [feedback, setFeedback] = useState(mockFeedback);
	const [selectedRows, setSelectedRows] = useState<string[]>([]);

	// Find faculty profile for current user
	const faculty = useMemo(() => facultyList.find(f => f.email === user?.email), [facultyList, user]);
	// Courses for this faculty
	const myCourses = useMemo(() => courses.filter(c => c.faculty === faculty?.name), [courses, faculty]);
	// All course names (for dropdowns/filters) - only those with feedback
	const allCourseNames = useMemo(() => Array.from(new Set(feedback.map(f => f.course))), [feedback]);

	// Filter and search feedback (show all feedback for selected course, not just myCourses)
	const myFeedback = useMemo(() => {
		let filtered = feedback;
		if (courseFilter !== 'all') filtered = filtered.filter(f => f.course === courseFilter);
		if (sentimentFilter !== 'all') filtered = filtered.filter(f => analyzeSentiment(f.comment) === sentimentFilter);
		if (ratingFilter !== 'all') filtered = filtered.filter(f => f.rating === ratingFilter);
		if (dateRange.from) filtered = filtered.filter(f => f.date >= dateRange.from);
		if (dateRange.to) filtered = filtered.filter(f => f.date <= dateRange.to);
		if (search) filtered = filtered.filter(f => f.student.toLowerCase().includes(search.toLowerCase()) || f.comment.toLowerCase().includes(search.toLowerCase()));
		if (filter !== 'all') filtered = filtered.filter(f => f.status === filter);
		return filtered;
	}, [feedback, search, filter, courseFilter, sentimentFilter, ratingFilter, dateRange]);

	// Add sentiment to feedback
	// --- Analytics/stat/keyword code (after all memo variables and state/hooks) ---

	const myFeedbackWithSentiment = useMemo(() =>
		myFeedback.map(f => ({ ...f, sentiment: analyzeSentiment(f.comment) })),
		[myFeedback]
	);

	// Pagination logic
	// --- Analytics/stat/keyword code (strictly after all memo variables) ---
	// Feedback trend over time (by date)
	const trendData = useMemo(() => {
		const map = new Map();
		myFeedbackWithSentiment.forEach(f => {
			map.set(f.date, (map.get(f.date) || 0) + 1);
		});
		return Array.from(map.entries()).map(([date, count]) => ({ date, count }));
	}, [myFeedbackWithSentiment]);

	// Rating distribution
	const ratingData = useMemo(() => {
		const dist = [1,2,3,4,5].map(r => ({ rating: r, count: 0 }));
		myFeedbackWithSentiment.forEach(f => {
			const idx = dist.findIndex(d => d.rating === f.rating);
			if (idx !== -1) dist[idx].count++;
		});
		return dist;
	}, [myFeedbackWithSentiment]);

	// Sentiment breakdown
	const sentimentData = useMemo(() => {
		const counts = { positive: 0, neutral: 0, negative: 0 };
		myFeedbackWithSentiment.forEach(f => { counts[f.sentiment]++; });
		return [
			{ sentiment: 'positive', count: counts.positive },
			{ sentiment: 'neutral', count: counts.neutral },
			{ sentiment: 'negative', count: counts.negative },
		];
	}, [myFeedbackWithSentiment]);

	// Top keywords (simple word frequency, positive/negative)
	const positiveWords = ['great','good','excellent','love','helpful','amazing','fantastic','enjoyed','clear','well','thank'];
	const negativeWords = ['bad','poor','confusing','boring','slow','fast','difficult','hard','hate','problem','issue'];
	function getTopKeywords(sentiment: 'positive'|'negative', topN = 5) {
		const freq: Record<string, number> = {};
		myFeedbackWithSentiment.forEach(f => {
			if (f.sentiment === sentiment) {
				f.comment.toLowerCase().split(/\W+/).forEach(word => {
					if ((sentiment === 'positive' ? positiveWords : negativeWords).includes(word)) {
						freq[word] = (freq[word] || 0) + 1;
					}
				});
			}
		});
		return Object.entries(freq).sort((a,b) => Number(b[1])-Number(a[1])).slice(0,topN);
	}
	const topPositive = getTopKeywords('positive');
	const topNegative = getTopKeywords('negative');

	// Actionable Insights (demo logic)

	// Actionable Insights
	const total = myFeedbackWithSentiment.length;
	const avgRating = total ? (myFeedbackWithSentiment.reduce((sum, f) => sum + f.rating, 0) / total).toFixed(2) : '-';
	const positivePct = total ? Math.round(sentimentData[0].count/total*100) : 0;
	const negativePct = total ? Math.round(sentimentData[2].count/total*100) : 0;
	const mostCommonNeg = topNegative.length ? topNegative[0][0] : null;
	const avgRatingNum = typeof avgRating === 'string' ? parseFloat(avgRating) : avgRating;
	const insights: string[] = [];
	if (avgRatingNum < 3.5) insights.push('Average rating is below 3.5. Consider reviewing course materials or teaching methods.');
	if (positivePct > 70) insights.push('High percentage of positive feedback. Keep up the good work!');
	if (negativePct > 20) insights.push('Negative feedback is above 20%. Review most common negative keywords and address concerns.');
	if (mostCommonNeg) insights.push(`Most common negative keyword: "${mostCommonNeg}". Consider targeted improvements.`);
	if (trendData.length > 1 && trendData[trendData.length-1].count > trendData[0].count) insights.push('Feedback volume is increasing. Monitor for emerging issues or trends.');
	if (topPositive.length > 0) insights.push(`Top positive keyword: "${topPositive[0][0]}". Leverage this strength.`);
	if (topNegative.length > 0) insights.push(`Top negative keyword: "${topNegative[0][0]}". Address this area.`);
	useEffect(() => { setPage(1); }, [myFeedbackWithSentiment, pageSize]);
	const totalPages = Math.ceil(myFeedbackWithSentiment.length / pageSize) || 1;
	const pagedFeedback = myFeedbackWithSentiment.slice((page-1)*pageSize, page*pageSize);

	// Helper: Add new feedback
	const handleAddFeedback = () => {
	  if (!newFeedback.comment || !newFeedback.course || !newFeedback.date) return;
	  setFeedback(prev => [
	    {
	      id: (Date.now() + Math.random()).toString(),
	      student: newFeedback.anonymous ? 'Anonymous' : (newFeedback.student || user?.name || 'Anonymous'),
	      course: newFeedback.course,
	      date: newFeedback.date,
	      rating: newFeedback.rating,
	      comment: newFeedback.comment,
	      status: 'pending',
	      response: '',
	      anonymous: newFeedback.anonymous,
	    },
	    ...prev
	  ]);
	  setShowAddModal(false);
	  setNewFeedback({ student: '', course: '', date: '', rating: 5, comment: '', anonymous: false });
	};

	// Helper: Toggle row selection
	const toggleRow = (id: string) => {
		setSelectedRows(prev => prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]);
	};
	// Helper: Mark feedback as reviewed
	const handleRespond = (id: string) => {
		setFeedback(prev => prev.map(f => f.id === id ? { ...f, status: 'reviewed' } : f));
	};
	// Helper: Set suggested reply for a feedback
	const handleSuggestReply = (id: string) => {
		setFeedback(prev => prev.map(f =>
			f.id === id
				? { ...f, response: getSuggestedReply(f.comment, analyzeSentiment(f.comment)) }
				: f
		));
	};
	// Bulk reply to selected feedback
	const handleBulkReply = () => {
		setFeedback(prev => prev.map(f =>
			selectedRows.includes(f.id)
				? { ...f, response: bulkReply, status: 'reviewed' }
				: f
		));
		setShowBulkReply(false);
		setBulkReply('');
		setSelectedRows([]);
	};

		return (
					<div className="min-h-screen bg-background animate-fade-in relative">
					{/* Add Feedback Modal */}
					{showAddModal && (
					  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
					    <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md animate-fade-in">
					      <h2 className="text-xl font-bold mb-4">Add Feedback</h2>
					      <div className="space-y-3">
					        <input
					          type="text"
					          className="border rounded px-3 py-2 w-full"
					          placeholder="Your Name (optional if anonymous)"
					          value={newFeedback.student}
					          onChange={e => setNewFeedback(f => ({ ...f, student: e.target.value }))}
					          disabled={newFeedback.anonymous}
					        />
					        <select
					          className="border rounded px-3 py-2 w-full"
					          value={newFeedback.course}
					          onChange={e => setNewFeedback(f => ({ ...f, course: e.target.value }))}
					        >
					          <option value="">Select Course</option>
					          {myCourses.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
					        </select>
					        <input
					          type="date"
					          className="border rounded px-3 py-2 w-full"
					          value={newFeedback.date}
					          onChange={e => setNewFeedback(f => ({ ...f, date: e.target.value }))}
					        />
					        <select
					          className="border rounded px-3 py-2 w-full"
					          value={newFeedback.rating}
					          onChange={e => setNewFeedback(f => ({ ...f, rating: Number(e.target.value) }))}
					        >
					          {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars</option>)}
					        </select>
					        <textarea
					          className="border rounded px-3 py-2 w-full"
					          placeholder="Your feedback..."
					          value={newFeedback.comment}
					          onChange={e => setNewFeedback(f => ({ ...f, comment: e.target.value }))}
					          rows={3}
					        />
					        <label className="flex items-center gap-2">
					          <input
					            type="checkbox"
					            checked={newFeedback.anonymous}
					            onChange={e => setNewFeedback(f => ({ ...f, anonymous: e.target.checked }))}
					          />
					          <span>Submit as Anonymous</span>
					        </label>
					      </div>
					      <div className="flex justify-end gap-2 mt-6">
					        <button className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300" onClick={() => setShowAddModal(false)}>Cancel</button>
					        <button
					          className="px-4 py-2 rounded bg-primary text-white hover:bg-secondary disabled:opacity-50"
					          onClick={handleAddFeedback}
					          disabled={!newFeedback.comment || !newFeedback.course || !newFeedback.date}
					        >
					          Add Feedback
					        </button>
					      </div>
					    </div>
					  </div>
					)}
				<header className="py-10 text-center bg-gradient-to-r from-primary to-secondary border-b shadow-lg">
					<h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg">Faculty Feedback</h1>
					<div className="text-lg text-white/90">View, analyze, and respond to student feedback</div>
				</header>
						<div className="container py-10 space-y-10 max-w-7xl mx-auto">
						  {/* Export to CSV Button */}
						  <div className="flex justify-end mb-4">
						    <button
						      className="px-4 py-2 rounded bg-primary text-white hover:bg-secondary transition-colors duration-200 shadow"
						      onClick={() => {
						        // Export myFeedback to CSV
						        const headers = ['Student','Course','Date','Rating','Comment','Sentiment','Anonymous','Status','Reply'];
														        const rows = myFeedback.map(f => [
														          f.student,
														          f.course,
														          f.date,
														          f.rating,
														          f.comment.replace(/\n/g, ' '),
														          analyzeSentiment(f.comment),
														          f.anonymous ? 'Yes' : 'No',
														          f.status,
														          f.response || ''
														        ]);
						        const csv = [headers, ...rows].map(r => r.map(x => '"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\r\n');
						        const blob = new Blob([csv], { type: 'text/csv' });
						        const url = URL.createObjectURL(blob);
						        const a = document.createElement('a');
						        a.href = url;
						        a.download = 'faculty_feedback.csv';
						        document.body.appendChild(a);
						        a.click();
						        setTimeout(() => {
						          document.body.removeChild(a);
						          URL.revokeObjectURL(url);
						        }, 100);
						      }}
						    >
						      Export Data (CSV)
						    </button>
						  </div>
					{/* Insights Row */}
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
						<Card className="bg-gradient-to-br from-primary/80 to-secondary/80 text-white shadow-xl flex flex-col items-center justify-center p-6 rounded-2xl transition-transform duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in">
							<CardHeader className="p-0 mb-2"><CardTitle className="text-lg font-bold tracking-wide">Total Feedback</CardTitle></CardHeader>
							<CardContent className="flex flex-col items-center p-0">
								<div className="text-4xl font-extrabold drop-shadow-lg">{total}</div>
								<div className="mt-2"> <Users /> </div>
							</CardContent>
						</Card>
						<Card className="bg-gradient-to-br from-green-500/80 to-green-700/80 text-white shadow-xl flex flex-col items-center justify-center p-6 rounded-2xl transition-transform duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in delay-100">
							<CardHeader className="p-0 mb-2"><CardTitle className="text-lg font-bold tracking-wide">Avg. Rating</CardTitle></CardHeader>
							<CardContent className="flex flex-col items-center p-0">
								<div className="text-4xl font-extrabold drop-shadow-lg">{avgRating}</div>
								<div className="mt-2"> <Smile /> </div>
							</CardContent>
						</Card>
						<Card className="bg-gradient-to-br from-yellow-400/80 to-yellow-600/80 text-white shadow-xl flex flex-col items-center justify-center p-6 rounded-2xl transition-transform duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in delay-200">
							<CardHeader className="p-0 mb-2"><CardTitle className="text-lg font-bold tracking-wide">Positive %</CardTitle></CardHeader>
							<CardContent className="flex flex-col items-center p-0">
								<div className="text-4xl font-extrabold drop-shadow-lg">{positivePct + '%'}</div>
								<div className="mt-2"> <Smile /> </div>
							</CardContent>
						</Card>
						<Card className="bg-gradient-to-br from-pink-500/80 to-pink-700/80 text-white shadow-xl flex flex-col items-center justify-center p-6 rounded-2xl transition-transform duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in delay-300">
							<CardHeader className="p-0 mb-2"><CardTitle className="text-lg font-bold tracking-wide">Negative %</CardTitle></CardHeader>
							<CardContent className="flex flex-col items-center p-0">
								<div className="text-4xl font-extrabold drop-shadow-lg">{negativePct + '%'}</div>
								<div className="mt-2"> <Frown /> </div>
								{mostCommonNeg && <div className="text-xs mt-1">Most common: {mostCommonNeg}</div>}
							</CardContent>
						</Card>
					</div>
					<div className="flex items-center gap-4 mb-8">
						<div className="flex-1 h-0.5 bg-gradient-to-r from-primary/30 via-secondary/30 to-transparent rounded-full" />
						<span className="text-lg font-semibold text-muted-foreground tracking-wide">Analytics & Trends</span>
						<div className="flex-1 h-0.5 bg-gradient-to-l from-primary/30 via-secondary/30 to-transparent rounded-full" />
					</div>

					{/* Charts Row */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
						{/* Feedback Trend */}
						<Card className="rounded-2xl shadow-lg animate-fade-in">
							<CardHeader className="pb-2"><CardTitle>Feedback Trend</CardTitle></CardHeader>
							<CardContent>
								<div className="text-xs text-muted-foreground mb-2">Number of feedback entries over time</div>
								<ChartContainer config={{ count: { color: '#6366f1', label: 'Feedback' } }}>
									<LineChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
										<XAxis dataKey="date" label={{ value: 'Date', position: 'insideBottom', offset: -5 }} />
										<YAxis allowDecimals={false} label={{ value: 'Count', angle: -90, position: 'insideLeft' }} />
										<ChartTooltip />
										<Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2} dot={false} isAnimationActive={true} />
									</LineChart>
								</ChartContainer>
							</CardContent>
						</Card>
						{/* Rating Distribution */}
						<Card className="rounded-2xl shadow-lg animate-fade-in delay-100">
							<CardHeader className="pb-2"><CardTitle>Rating Distribution</CardTitle></CardHeader>
							<CardContent>
								<div className="text-xs text-muted-foreground mb-2">Distribution of ratings received</div>
								<ChartContainer config={{ count: { color: '#f59e42', label: 'Count' } }}>
									<BarChart data={ratingData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
										<XAxis dataKey="rating" label={{ value: 'Rating', position: 'insideBottom', offset: -5 }} />
										<YAxis allowDecimals={false} label={{ value: 'Count', angle: -90, position: 'insideLeft' }} />
										<ChartTooltip />
										<Bar dataKey="count" fill="#f59e42" isAnimationActive={true} />
									</BarChart>
								</ChartContainer>
							</CardContent>
						</Card>
						{/* Sentiment Breakdown */}
						<Card className="rounded-2xl shadow-lg animate-fade-in delay-200">
							<CardHeader className="pb-2"><CardTitle>Sentiment Breakdown</CardTitle></CardHeader>
							<CardContent>
								<div className="text-xs text-muted-foreground mb-2">Breakdown of feedback sentiment</div>
								<ChartContainer config={{ count: { color: '#10b981', label: 'Count' } }}>
									<PieChart>
										<Pie data={sentimentData} dataKey="count" nameKey="sentiment" cx="50%" cy="50%" outerRadius={50} label isAnimationActive={true}>
											{sentimentData.map((entry, idx) => (
												<Cell key={entry.sentiment} fill={['#10b981','#fbbf24','#ef4444'][idx]} />
											))}
										</Pie>
										<ChartTooltip />
									</PieChart>
								</ChartContainer>
							</CardContent>
						</Card>
					</div>
					<div className="flex items-center gap-4 mb-8">
						<div className="flex-1 h-0.5 bg-gradient-to-r from-green-400/30 via-yellow-400/30 to-transparent rounded-full" />
						<span className="text-lg font-semibold text-muted-foreground tracking-wide">Top Keywords</span>
						<div className="flex-1 h-0.5 bg-gradient-to-l from-pink-400/30 via-yellow-400/30 to-transparent rounded-full" />
					</div>

					{/* Top Keywords Row */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
						<Card className="rounded-2xl shadow-lg animate-fade-in">
							<CardHeader><CardTitle>Top Positive Keywords</CardTitle></CardHeader>
							<CardContent>
								<div className="flex flex-wrap gap-2">
									{topPositive.length === 0 ? (
										<span className="text-muted-foreground">No data</span>
									) : (
										topPositive.map(([word, count]) => (
											<span
												key={String(word)}
												className="px-3 py-1 rounded-full bg-green-100 text-green-700 font-semibold text-xs shadow cursor-pointer transition-transform duration-200 hover:scale-110 relative group animate-fade-in"
											>
												{String(word)} <span className="opacity-60">({String(count)})</span>
												<span className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block bg-white text-green-700 text-xs rounded shadow px-2 py-1 z-10 whitespace-nowrap">
													Used {count} times
												</span>
											</span>
										))
									)}
								</div>
							</CardContent>
						</Card>
						<Card className="rounded-2xl shadow-lg animate-fade-in delay-100">
							<CardHeader><CardTitle>Top Negative Keywords</CardTitle></CardHeader>
							<CardContent>
								<div className="flex flex-wrap gap-2">
									{topNegative.length === 0 ? (
										<span className="text-muted-foreground">No data</span>
									) : (
										topNegative.map(([word, count]) => (
											<span
												key={String(word)}
												className="px-3 py-1 rounded-full bg-red-100 text-red-700 font-semibold text-xs shadow cursor-pointer transition-transform duration-200 hover:scale-110 relative group animate-fade-in"
											>
												{String(word)} <span className="opacity-60">({String(count)})</span>
												<span className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block bg-white text-red-700 text-xs rounded shadow px-2 py-1 z-10 whitespace-nowrap">
													Used {count} times
												</span>
											</span>
										))
									)}
								</div>
							</CardContent>
						</Card>
					</div>
					<div className="flex items-center gap-4 mb-8">
						<div className="flex-1 h-0.5 bg-gradient-to-r from-yellow-400/30 via-pink-400/30 to-transparent rounded-full" />
						<span className="text-lg font-semibold text-muted-foreground tracking-wide">Actionable Insights</span>
						<div className="flex-1 h-0.5 bg-gradient-to-l from-yellow-400/30 via-pink-400/30 to-transparent rounded-full" />
					</div>
					<Card className="rounded-2xl shadow-xl border-2 border-yellow-400 bg-yellow-50/80 flex flex-row items-center gap-4 p-6 mb-12 animate-fade-in">
						<div className="flex items-center justify-center w-12 h-12 rounded-full bg-yellow-300/80 text-yellow-900 mr-4">
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
								<path strokeLinecap="round" strokeLinejoin="round" d="M11.25 3.75a.75.75 0 011.5 0v.458a7.5 7.5 0 016.542 6.542h.458a.75.75 0 010 1.5h-.458a7.5 7.5 0 01-6.542 6.542v.458a.75.75 0 01-1.5 0v-.458a7.5 7.5 0 01-6.542-6.542H3.75a.75.75 0 010-1.5h.458A7.5 7.5 0 0110.75 4.208V3.75z" />
							</svg>
						</div>
						<div>
							<div className="text-lg font-semibold mb-1 text-yellow-900">Actionable Insights</div>
							<ul className="list-disc pl-5 text-yellow-900/90">
								{insights.length === 0 ? <li>No insights available.</li> : insights.map((insight, idx) => <li key={idx}>{insight}</li>)}
							</ul>
						</div>
					</Card>

					{/* Filter/Search Controls */}
					<div className="flex flex-wrap gap-2 mb-6 items-end">
						<input
							type="text"
							className="border rounded px-2 py-2"
							placeholder="Search by student or comment..."
							value={search}
							onChange={e => setSearch(e.target.value)}
						/>
								<select className="border rounded px-2 py-2" value={courseFilter} onChange={e => setCourseFilter(e.target.value)}>
									<option value="all">All Courses</option>
									{allCourseNames.map(name => <option key={name} value={name}>{name}</option>)}
								</select>
						<select className="border rounded px-2 py-2" value={sentimentFilter} onChange={e => setSentimentFilter(e.target.value as 'all' | 'positive' | 'neutral' | 'negative')}>
							<option value="all">All Sentiments</option>
							<option value="positive">Positive</option>
							<option value="neutral">Neutral</option>
							<option value="negative">Negative</option>
											      <select
											        className="border rounded px-3 py-2 w-full"
											        value={newFeedback.course}
											        onChange={e => setNewFeedback(f => ({ ...f, course: e.target.value }))}
											      >
											        <option value="">Select Course</option>
																			        {allCourseNames.map(name => (
																			          <option key={name} value={name}>{name}</option>
																			        ))}
											      </select>
							<option value="reviewed">Reviewed</option>
						</select>
						<div className="flex items-center gap-1">
							<span>Date:</span>
							<input type="date" className="border rounded px-2 py-1" value={dateRange.from} onChange={e => setDateRange(r => ({...r, from: e.target.value}))} />
							<span>-</span>
							<input type="date" className="border rounded px-2 py-1" value={dateRange.to} onChange={e => setDateRange(r => ({...r, to: e.target.value}))} />
						</div>
					</div>

					{/* Feedback Table */}
					<div className="overflow-x-auto rounded shadow border bg-gradient-to-br from-white via-blue-50 to-white">
					{/* Floating Action Button for Add Feedback */}
					<button
					  className="fixed bottom-8 right-8 z-50 bg-primary text-white rounded-full shadow-lg w-16 h-16 flex items-center justify-center text-3xl hover:scale-110 hover:bg-secondary transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-primary/30"
					  title="Add Feedback"
					  onClick={() => setShowAddModal(true)}
					>
					  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-8 h-8">
					    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
					  </svg>
					</button>
						<table className="w-full border rounded overflow-hidden text-sm">
							<thead className="sticky top-0 z-20 bg-background/80 backdrop-blur border-b">
								<tr>
									<th className="py-2 px-2 text-left"></th>
									<th className="py-2 px-2 text-left">Student</th>
									<th className="py-2 px-2 text-left">Course</th>
									<th className="py-2 px-2 text-left">Date</th>
									<th className="py-2 px-2 text-left">Rating</th>
									<th className="py-2 px-2 text-left">Comment</th>
									<th className="py-2 px-2 text-left">Sentiment</th>
									<th className="py-2 px-2 text-left">Anonymous</th>
									<th className="py-2 px-2 text-left">Status</th>
									<th className="py-2 px-2 text-left">Action</th>
									<th className="py-2 px-2 text-left">Reply</th>
								</tr>
							</thead>
							<tbody>
								{pagedFeedback.length === 0 ? (
									<tr>
										<td colSpan={11} className="text-center py-8 text-muted-foreground">No feedback found for the selected filters.</td>
									</tr>
								) : (
									pagedFeedback.map((f, i) => (
										<tr
											key={f.id}
											className={
												`border-t transition-colors cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-primary/10`}
										>
											<td className="py-2 px-2">
												<input type="checkbox" checked={selectedRows.includes(f.id)} onChange={() => toggleRow(f.id)} className="accent-primary w-4 h-4" />
											</td>
											<td className="py-2 px-2">
												{f.anonymous ? (
													<span className="inline-flex items-center gap-1 text-gray-400">
														<span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-200">
															<UserCircle className="w-6 h-6" />
														</span>
														Anonymous
													</span>
												) : (
													<span className="inline-flex items-center gap-2">
														<span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs">
															{getInitials(f.student)}
														</span>
														{f.student}
													</span>
												)}
											</td>
											<td className="py-2 px-2">{f.course}</td>
											<td className="py-2 px-2">{f.date}</td>
											<td className="py-2 px-2">{f.rating}</td>
											<td className="py-2 px-2">{f.comment}</td>
											<td className="py-2 px-2">
												{f.sentiment === 'positive' && <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold"><Smile className="w-4 h-4" /> Positive</span>}
												{f.sentiment === 'neutral' && <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold"><Meh className="w-4 h-4" /> Neutral</span>}
												{f.sentiment === 'negative' && <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold"><Frown className="w-4 h-4" /> Negative</span>}
											</td>
											<td className="py-2 px-2">{f.anonymous ? 'Yes' : 'No'}</td>
											<td className="py-2 px-2">
												{f.status === 'pending' ? (
													<span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold">Pending</span>
												) : (
													<span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">Reviewed</span>
												)}
											</td>
											<td className="py-2 px-2">
												{f.status === 'pending' ? (
													<Button size="sm" variant="secondary" onClick={e => { e.stopPropagation(); handleRespond(f.id); }}>
														Mark Reviewed
													</Button>
												) : (
													<span className="text-green-600 font-semibold">Reviewed</span>
												)}
												<Button size="sm" variant="ghost" className="ml-2" onClick={e => { e.stopPropagation(); handleSuggestReply(f.id); }}>
													Suggest Reply
												</Button>
											</td>
											<td className="py-2 px-2">
												<input
													type="text"
													className="border rounded px-2 py-1 w-full"
													value={f.response || ''}
													placeholder="Reply..."
													onChange={e => setFeedback(prev => prev.map(fb => fb.id === f.id ? { ...fb, response: e.target.value } : fb))}
												/>
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					</div>

					{/* Pagination Controls */}
					<div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mt-4">
						<div className="flex items-center gap-2">
							<span className="text-sm">Rows per page:</span>
							<select className="border rounded px-2 py-1" value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}>
								{[5, 10, 20, 50].map(size => <option key={size} value={size}>{size}</option>)}
							</select>
						</div>
						<div className="flex items-center gap-2">
							<Button size="sm" variant="ghost" disabled={page === 1} onClick={() => setPage(1)}>&laquo;</Button>
							<Button size="sm" variant="ghost" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>&lsaquo;</Button>
							<span className="text-sm">Page</span>
							<input
								type="number"
								min={1}
								max={totalPages}
								value={page}
								onChange={e => setPage(Math.max(1, Math.min(totalPages, Number(e.target.value))))}
								className="border rounded px-2 py-1 w-14 text-center"
							/>
							<span className="text-sm">of {totalPages}</span>
							<Button size="sm" variant="ghost" disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>&rsaquo;</Button>
							<Button size="sm" variant="ghost" disabled={page === totalPages} onClick={() => setPage(totalPages)}>&raquo;</Button>
						</div>
					</div>

					{/* Recent Feedback Section */}
					<Card className="mt-10 rounded-2xl shadow-lg animate-fade-in">
						<CardHeader>
							<CardTitle className="text-lg font-bold tracking-wide">Recent Feedback</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								{myFeedbackWithSentiment.slice(0, 3).map((f) => (
									<div key={f.id} className="p-4 border rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 shadow-sm">
										<div className="flex items-start justify-between mb-2">
											<div className="flex items-center gap-2">
												<span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs">
													{getInitials(f.student)}
												</span>
												<span className="font-medium">{f.student}</span>
												<Badge variant="outline">{f.course}</Badge>
											</div>
											<div className="flex items-center gap-1 mb-1">
												<span className="text-yellow-500 font-bold">{f.rating}★</span>
											</div>
										</div>
										<p className="mb-2">{f.comment}</p>
										<div className="flex items-center gap-2">
											<Badge variant="outline" className={f.sentiment === 'positive' ? 'bg-green-100 text-green-700' : f.sentiment === 'negative' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}>
												{f.sentiment.charAt(0).toUpperCase() + f.sentiment.slice(1)}
											</Badge>
										</div>
									</div>
								))}
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		);
}

export default FacultyFeedback;


