import React, { useMemo, useState } from 'react';
import {
	Breadcrumb,
	BreadcrumbList,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbPage,
	BreadcrumbSeparator
} from '../../components/ui/breadcrumb';
import { Lightbulb, Link, BarChart2, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { ChartContainer } from '../../components/ui/chart';
import { LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';
import { useStore } from '../../store/useStore';

const FacultyResearch: React.FC = () => {
	const user = useStore(s => s.user);
	const facultyList = useStore(s => s.faculty);
	const publications = useStore(s => s.publications);
	const addPublication = useStore(s => s.addPublication);
	const [search, setSearch] = useState('');
	const [filter, setFilter] = useState<'all' | 'published' | 'under-review' | 'draft'>('all');
	const [showAdd, setShowAdd] = useState(false);
	const [newPub, setNewPub] = useState({ title: '', journal: '', doi: '', year: '', status: 'draft', authors: user?.name || '' });
	const [submitted, setSubmitted] = useState(false);

	// Find faculty profile for current user
	const faculty = useMemo(() => facultyList.find(f => f.email === user?.email), [facultyList, user]);
	// Publications for this faculty
	let myPublications = useMemo(() => publications.filter(p => p.authors?.includes(faculty?.name)), [publications, faculty]);
	// Search
	if (search) {
		myPublications = myPublications.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.journal.toLowerCase().includes(search.toLowerCase()));
	}
	// Filter
	if (filter !== 'all') {
		myPublications = myPublications.filter(p => p.status === filter);
	}


			// Analytics
			const total = myPublications.length;
			const published = myPublications.filter(p => p.status === 'published').length;
			const underReview = myPublications.filter(p => p.status === 'under-review').length;
			const draft = myPublications.filter(p => p.status === 'draft').length;
			const citations = myPublications.reduce((acc, p) => acc + (p.citations || 0), 0);

			// Enhanced: Publications by year for trend chart
			const years = Array.from(new Set(myPublications.map(p => p.year))).sort((a, b) => a - b);
			const citationTrend = years.map(year => ({
				year,
				citations: myPublications.filter(p => p.year === year).reduce((acc, p) => acc + (p.citations || 0), 0),
				count: myPublications.filter(p => p.year === year).length
			}));

			// Enhanced: Top journals and topics for demo data
			const allWords = myPublications.flatMap(p => p.title.split(/\s+/).map(w => w.toLowerCase())).filter(w => w.length > 3 && !['the','and','with','from','that','this','into','your','will','have','for','are','has','was','but','not','all','can','use','one','two','our','out','new','its','more','than','any','may','via','per','each','such','most','some','also','their','been','were','which','when','then','them','they','who','how','why','what','where','upon','over','under','into','onto','upon','about','like','just','very','much','many','even','only','both','between','after','before','since','until','while','during','across','against','among','around','because','despite','except','inside','outside','through','without','within','would','should','could','might','must','shall','do','does','did','done','doing','having','being','be','is','am','was','were','been','are','as','at','by','in','of','on','to','up','with','an','a','or','if','it','so','no','yes','yet','nor','off','out','own','same','too','very','via','upon','yet','you','your','yours','my','mine','his','her','hers','their','theirs','our','ours'].includes(w));
			const wordCounts: Record<string, number> = {};
			allWords.forEach(w => { wordCounts[w] = (wordCounts[w] || 0) + 1; });
			const trendingTopics = Object.entries(wordCounts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([word]) => word);

			const journalCounts: Record<string, number> = {};
			myPublications.forEach(p => { if (p.journal) journalCounts[p.journal] = (journalCounts[p.journal] || 0) + 1; });
			const trendingJournals = Object.entries(journalCounts).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([journal]) => journal);

		// Smart research recommendations (demo): Suggest publishing in top journals or on trending topics
		const recommendations = [
			trendingJournals.length > 0 ? `Consider submitting to top journal: ${trendingJournals[0]}` : null,
			trendingTopics.length > 0 ? `Explore more on trending topic: ${trendingTopics[0]}` : null,
			total > 10 ? 'You have a strong publication record! Consider collaborating with colleagues.' : null
		].filter(Boolean);

		function handleAddPublication() {
			if (!newPub.title || !newPub.journal || !newPub.year) return;
			// Always include the current user's name in authors
			const authorList = new Set([
				...(newPub.authors ? newPub.authors.split(',').map(a => a.trim()) : []),
				user?.name || ''
			]);
			addPublication({
				title: newPub.title,
				journal: newPub.journal,
				doi: newPub.doi,
				year: Number(newPub.year),
				authors: Array.from(authorList).filter(Boolean),
				status: newPub.status as 'draft' | 'under-review' | 'accepted' | 'published',
				citations: 0
			});
			setShowAdd(false);
			setNewPub({ title: '', journal: '', doi: '', year: '', status: 'draft', authors: user?.name || '' });
			setSubmitted(true);
			setTimeout(() => setSubmitted(false), 2000);
		}

	function exportCSV() {
		const rows = [['Title', 'Journal', 'Year', 'Status', 'Authors'], ...myPublications.map(p => [p.title, p.journal, String(p.year), p.status, p.authors.join('; ')])];
		const csv = rows.map(r => r.map(x => `"${x}"`).join(',')).join('\n');
		const blob = new Blob([csv], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url; a.download = `publications.csv`;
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
				<h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg">Research & Publications</h1>
				<div className="text-lg text-white/90">Manage and analyze your research output</div>
			</header>
			<div className="container py-10 space-y-10">

				   {/* Analytics Cards: Expanded and moved below header */}
				   <div className="w-full flex justify-center mt-10 mb-10">
					   <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-5 gap-6">
						   <Card className="bg-gradient-to-br from-primary/80 to-secondary/80 text-white shadow-xl flex flex-col items-center justify-center p-6">
							   <div className="text-4xl font-extrabold">{total}</div>
							   <div className="text-base mt-2 font-medium">Total Publications</div>
						   </Card>
						   <Card className="bg-gradient-to-br from-green-500/80 to-green-700/80 text-white shadow-xl flex flex-col items-center justify-center p-6">
							   <div className="text-4xl font-extrabold">{published}</div>
							   <div className="text-base mt-2 font-medium">Published</div>
						   </Card>
						   <Card className="bg-gradient-to-br from-yellow-400/80 to-yellow-600/80 text-white shadow-xl flex flex-col items-center justify-center p-6">
							   <div className="text-4xl font-extrabold">{underReview}</div>
							   <div className="text-base mt-2 font-medium">Under Review</div>
						   </Card>
						   <Card className="bg-gradient-to-br from-pink-500/80 to-pink-700/80 text-white shadow-xl flex flex-col items-center justify-center p-6">
							   <div className="text-4xl font-extrabold">{draft}</div>
							   <div className="text-base mt-2 font-medium">Drafts</div>
						   </Card>
						   <Card className="bg-gradient-to-br from-blue-500/80 to-blue-700/80 text-white shadow-xl flex flex-col items-center justify-center p-6">
							   <div className="text-4xl font-extrabold">{citations}</div>
							   <div className="text-base mt-2 font-medium">Total Citations</div>
						   </Card>
					   </div>
				   </div>

				   {/* ORCID & Google Scholar Integration Card: moved below analytics cards */}
				   <div className="w-full flex justify-center mb-10">
					   <Card className="w-full max-w-6xl mx-auto p-0 animate-fade-in border-2 border-blue-400 shadow-xl">
						   <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-r from-blue-500/80 to-cyan-400/80 rounded-t">
							   <div className="flex flex-col md:flex-row md:items-center gap-2 w-full">
								   <div className="flex flex-col md:flex-row md:items-center gap-2 flex-1">
									   <span className="text-2xl font-bold text-white">ORCID & Google Scholar Integration</span>
									   <span className="text-xs text-white/80 font-medium ml-2">Import publications from external profiles (coming soon)</span>
								   </div>
								   <div className="flex flex-col md:flex-row md:items-center gap-2 mt-2 md:mt-0">
									   <Button size="sm" variant="secondary" className="bg-white text-blue-700 font-semibold" disabled>Connect ORCID</Button>
									   <Button size="sm" variant="secondary" className="bg-white text-green-700 font-semibold" disabled>Connect Google Scholar</Button>
									   <Button size="sm" variant="outline" className="border-blue-500 text-blue-700 font-semibold" onClick={() => setShowAdd(true)}>Add Publication</Button>
									   <Button size="sm" variant="outline" className="border-gray-400 text-gray-700 font-semibold" onClick={exportCSV} disabled={myPublications.length === 0}>Export</Button>
								   </div>
							   </div>
						   </CardHeader>
						   <CardContent className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-white rounded-b">
							   <input
								   type="text"
								   className="border rounded px-3 py-2 flex-1 min-w-[200px]"
								   placeholder="Search by title or journal..."
								   value={search}
								   onChange={e => setSearch(e.target.value)}
								   aria-label="Search publications"
							   />
							   <select
								   className="border rounded px-3 py-2"
								   value={filter}
								   onChange={e => setFilter(e.target.value as 'all' | 'published' | 'under-review' | 'draft')}
								   aria-label="Filter publications"
							   >
								   <option value="all">All</option>
								   <option value="published">Published</option>
								   <option value="under-review">Under Review</option>
								   <option value="draft">Draft</option>
							   </select>
							   <div className="flex gap-2 mt-2 md:mt-0">
								   <Button size="sm" variant="secondary" className="bg-blue-100 text-blue-700 font-semibold" disabled>All</Button>
								   {/* Add more filter tabs as needed */}
							   </div>
						   </CardContent>
					   </Card>
				   </div>




				   {/* Collaborative Editing Entry Point (Expanded, modern) */}
				   <div className="w-full flex justify-center mb-10">
					   <Card className="w-full max-w-6xl mx-auto p-0 animate-fade-in border-2 border-purple-400 shadow-xl">
						   <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-r from-purple-500/80 to-fuchsia-400/80 rounded-t">
							   <div className="flex flex-col md:flex-row md:items-center gap-2 w-full">
								   <div className="flex flex-col md:flex-row md:items-center gap-2 flex-1">
									   <span className="text-2xl font-bold text-white">Collaborative Editing</span>
									   <span className="text-xs text-white/80 font-medium ml-2">Edit research drafts with colleagues in real time (coming soon)</span>
								   </div>
								   <div className="flex flex-col md:flex-row md:items-center gap-2 mt-2 md:mt-0">
									   <Button size="sm" variant="secondary" className="bg-white text-purple-700 font-semibold" disabled>Start Collaborative Editing</Button>
								   </div>
							   </div>
						   </CardHeader>
						   <CardContent className="flex flex-col md:flex-row md:items-center gap-4 p-4 bg-white rounded-b">
							   <div className="text-muted-foreground">Real-time collaborative editing for research drafts will be available soon. Invite colleagues and co-author seamlessly.</div>
						   </CardContent>
					   </Card>
				   </div>


				   {/* Citation Trend & Trending Topics/Journals/Recommendations Side by Side */}
				   <div className="w-full max-w-6xl mx-auto mb-6 flex flex-col md:flex-row gap-6 animate-fade-in">
					   {/* Citation Trend Visualization (left) */}
					   <Card className="flex-1 border-2 border-blue-400">
						   <CardHeader className="flex flex-row items-center gap-2">
							   <BarChart2 className="text-blue-500" />
							   <CardTitle>Citation & Publication Trend</CardTitle>
							   <CardDescription>Yearly citation and publication counts</CardDescription>
						   </CardHeader>
						   <CardContent>
							   <ChartContainer config={{ citations: { color: '#2563eb', label: 'Citations' }, count: { color: '#22c55e', label: 'Publications' } }} style={{ height: 220 }}>
								   <ReLineChart data={citationTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
									   <CartesianGrid strokeDasharray="3 3" />
									   <XAxis dataKey="year" />
									   <YAxis allowDecimals={false} />
									   <Tooltip />
									   <Line type="monotone" dataKey="citations" stroke="#2563eb" strokeWidth={2} dot={true} isAnimationActive name="Citations" />
									   <Line type="monotone" dataKey="count" stroke="#22c55e" strokeWidth={2} dot={true} isAnimationActive name="Publications" />
								   </ReLineChart>
							   </ChartContainer>
						   </CardContent>
					   </Card>

					   {/* Trending Topics & Journals & Recommendations (right) */}
					   <Card className="flex-1 border-2 border-green-400">
						   <CardHeader className="flex flex-row items-center gap-2">
							   <Lightbulb className="text-green-500" />
							   <CardTitle>Trending Topics, Journals & Recommendations</CardTitle>
							   <CardDescription>Insights from your research data</CardDescription>
						   </CardHeader>
						   <CardContent>
							   <div className="flex flex-col gap-8">
								   <div>
									   <div className="font-semibold mb-1">Trending Topics:</div>
									   {trendingTopics.length === 0 ? (
										   <div className="text-muted-foreground">No trending topics found.</div>
									   ) : (
										   <ul className="list-disc pl-5">
											   {trendingTopics.map((t, i) => <li key={i}>{t}</li>)}
										   </ul>
									   )}

									   <div className="font-semibold mb-1 mt-4">Trending Journals:</div>
									   {trendingJournals.length === 0 ? (
										   <div className="text-muted-foreground">No trending journals found.</div>
									   ) : (
										   <ul className="list-disc pl-5">
											   {trendingJournals.map((j, i) => <li key={i}>{j}</li>)}
										   </ul>
									   )}
								   </div>
								   <div>
									   <div className="font-semibold mb-1">Smart Recommendations:</div>
									   {recommendations.length === 0 ? <div className="text-muted-foreground">No recommendations at this time.</div> : (
										   <ul className="list-disc pl-5">
											   {recommendations.map((r, i) => <li key={i}>{r}</li>)}
										   </ul>
									   )}
								   </div>
							   </div>
						   </CardContent>
					   </Card>
				   </div>

				{/* Add publication modal */}
				{showAdd && (
					<Card className="max-w-lg mx-auto animate-fade-in">
						<CardHeader>
							<CardTitle>Add Publication</CardTitle>
							<CardDescription>Enter details for your new publication</CardDescription>
						</CardHeader>
						<CardContent className="space-y-3">
							<input type="text" className="border rounded px-3 py-2 w-full" placeholder="Title" value={newPub.title} onChange={e => setNewPub({ ...newPub, title: e.target.value })} />
							<input type="text" className="border rounded px-3 py-2 w-full" placeholder="Journal" value={newPub.journal} onChange={e => setNewPub({ ...newPub, journal: e.target.value })} />
							<input type="text" className="border rounded px-3 py-2 w-full" placeholder="DOI" value={newPub.doi} onChange={e => setNewPub({ ...newPub, doi: e.target.value })} />
							<input type="number" className="border rounded px-3 py-2 w-full" placeholder="Year" value={newPub.year} onChange={e => setNewPub({ ...newPub, year: e.target.value })} />
							<input type="text" className="border rounded px-3 py-2 w-full" placeholder="Authors (comma separated)" value={newPub.authors} onChange={e => setNewPub({ ...newPub, authors: e.target.value })} />
							<div className="text-xs text-muted-foreground">Your name will always be included as an author.</div>
							<select className="border rounded px-3 py-2 w-full" value={newPub.status} onChange={e => setNewPub({ ...newPub, status: e.target.value })}>
								<option value="published">Published</option>
								<option value="under-review">Under Review</option>
								<option value="draft">Draft</option>
							</select>
							<div className="flex justify-end gap-2 mt-2">
								<Button size="sm" variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
								<Button size="sm" onClick={handleAddPublication}>Add</Button>
							</div>
						</CardContent>
					</Card>
				)}

				   {/* Publications table (expanded) */}
				   <div className="w-full flex justify-center mb-10">
					   <Card className="w-full max-w-6xl mx-auto animate-fade-in shadow-xl border-2 border-gray-300">
						   <CardHeader>
							   <CardTitle>My Publications</CardTitle>
							   <CardDescription>List of your research output</CardDescription>
						   </CardHeader>
						   <CardContent>
							   {myPublications.length === 0 ? (
								   <div className="text-muted-foreground">No publications found.</div>
							   ) : (
								   <table className="w-full border rounded overflow-hidden text-sm">
									   <thead>
										   <tr className="bg-muted-foreground/10">
											   <th className="py-2 px-2 text-left">Title</th>
											   <th className="py-2 px-2 text-left">Journal</th>
											   <th className="py-2 px-2 text-left">Year</th>
											   <th className="py-2 px-2 text-left">Status</th>
											   <th className="py-2 px-2 text-left">Authors</th>
											   <th className="py-2 px-2 text-left">Citations</th>
										   </tr>
									   </thead>
									   <tbody>
										   {myPublications.map((p, i) => (
											   <tr key={i} className="border-t">
												   <td className="py-2 px-2">{p.title}</td>
												   <td className="py-2 px-2">{p.journal}</td>
												   <td className="py-2 px-2">{p.year}</td>
												   <td className="py-2 px-2">{p.status}</td>
												   <td className="py-2 px-2">{p.authors.join(', ')}</td>
												   <td className="py-2 px-2">{p.citations}</td>
											   </tr>
										   ))}
									   </tbody>
								   </table>
							   )}
							   {submitted && <div className="text-green-600 mt-2">Publication added successfully!</div>}
						   </CardContent>
					   </Card>
				   </div>
			</div>
		</div>
	);

}
export default FacultyResearch;
