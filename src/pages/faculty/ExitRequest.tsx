import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/tabs';
import { LogOut, History, Calendar, MessageCircle, FileText } from 'lucide-react';
import { useStore } from '../../store/useStore';

// Mocked exit request history (replace with real API/store in production)
const mockHistory = [
	{ id: '1', date: '2025-07-01', reason: 'Retirement', status: 'Approved', lastDay: '2025-07-31', feedback: 'Great experience!' },
	{ id: '2', date: '2024-12-10', reason: 'Relocation', status: 'Rejected', lastDay: '2025-01-10', feedback: 'Sad to leave.' },
];

const ExitRequest: React.FC = () => {
	const user = useStore(s => s.user);
	const [form, setForm] = useState({ reason: '', lastDay: '', feedback: '' });
	const [submitted, setSubmitted] = useState(false);
	const [history, setHistory] = useState(mockHistory);

	function handleSubmit() {
		if (!form.reason || !form.lastDay) return;
		setHistory(prev => [
			{ id: String(Date.now()), date: new Date().toISOString().slice(0, 10), reason: form.reason, status: 'Pending', lastDay: form.lastDay, feedback: form.feedback },
			...prev
		]);
		setForm({ reason: '', lastDay: '', feedback: '' });
		setSubmitted(true);
		setTimeout(() => setSubmitted(false), 2000);
	}

	function exportCSV() {
		const rows = [['Date', 'Reason', 'Status', 'Last Day', 'Feedback'], ...history.map(r => [r.date, r.reason, r.status, r.lastDay, r.feedback])];
		const csv = rows.map(r => r.map(x => `"${x}"`).join(',')).join('\n');
		const blob = new Blob([csv], { type: 'text/csv' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url; a.download = `exit-requests.csv`;
		a.click();
	}

		return (
				<div className="min-h-screen bg-background animate-fade-in">
					<header className="py-10 text-center bg-gradient-to-r from-primary to-secondary border-b shadow-lg animate-fade-in">
						<h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg flex items-center justify-center gap-2">
							<LogOut className="w-8 h-8 text-white/80" /> Exit Management
						</h1>
						<div className="text-lg text-white/90">Submit and track your exit requests</div>
					</header>
					<div className="container py-10">
						<Tabs defaultValue="submit" className="w-full max-w-3xl mx-auto">
							  <TabsList className="mb-6 flex flex-wrap gap-2 w-full">
								<TabsTrigger value="submit" className="flex items-center gap-1"><LogOut className="w-4 h-4" /> Submit Exit Request</TabsTrigger>
								<TabsTrigger value="history" className="flex items-center gap-1"><History className="w-4 h-4" /> Request History</TabsTrigger>
							</TabsList>
							<TabsContent value="submit">
								<Card className="animate-fade-in shadow-xl border-2 border-primary/10">
									<CardHeader className="flex flex-row items-center gap-3 pb-2">
										<LogOut className="w-8 h-8 text-primary" />
										<div>
											<CardTitle className="text-2xl font-bold">Submit Exit Request</CardTitle>
											<CardDescription className="text-base">Fill the form to initiate your exit process</CardDescription>
										</div>
									</CardHeader>
									<CardContent className="space-y-6 pt-0">
										<div className="space-y-2">
											<label className="font-medium flex items-center gap-2"><FileText className="w-4 h-4 text-primary" /> Reason for Leaving</label>
											<Select value={form.reason} onValueChange={value => setForm(f => ({ ...f, reason: value }))}>
												<SelectTrigger>
													<SelectValue placeholder="Select reason" />
												</SelectTrigger>
												<SelectContent>
													<SelectItem value="career-opportunity">Better Career Opportunity</SelectItem>
													<SelectItem value="relocation">Relocation</SelectItem>
													<SelectItem value="personal">Personal Reasons</SelectItem>
													<SelectItem value="retirement">Retirement</SelectItem>
													<SelectItem value="higher-studies">Higher Studies</SelectItem>
													<SelectItem value="other">Other</SelectItem>
												</SelectContent>
											</Select>
										</div>
										<div className="space-y-2">
											<label className="font-medium flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> Last Working Day</label>
											<Input type="date" value={form.lastDay} onChange={e => setForm(f => ({ ...f, lastDay: e.target.value }))} />
										</div>
										<div className="space-y-2">
											<label className="font-medium flex items-center gap-2"><MessageCircle className="w-4 h-4 text-primary" /> Feedback (Optional)</label>
											<Textarea placeholder="Share your experience and suggestions..." value={form.feedback} onChange={e => setForm(f => ({ ...f, feedback: e.target.value }))} />
										</div>
										<Button className="w-full flex items-center gap-2" onClick={handleSubmit} disabled={!form.reason || !form.lastDay}>
											<LogOut className="w-4 h-4" /> Submit Exit Request
										</Button>
										{submitted && <div className="text-green-600 mt-2">Exit request submitted successfully!</div>}
									</CardContent>
								</Card>
							</TabsContent>
							<TabsContent value="history">
								<Card className="animate-fade-in shadow-xl border-2 border-primary/10">
									<CardHeader className="flex flex-row items-center gap-3 pb-2">
										<History className="w-8 h-8 text-primary" />
										<div>
											<CardTitle className="text-2xl font-bold">Exit Request History</CardTitle>
											<CardDescription className="text-base">Track status of your previous exit requests</CardDescription>
										</div>
									</CardHeader>
									<CardContent>
										{history.length === 0 ? (
											<div className="text-muted-foreground">No exit requests found.</div>
										) : (
											<div className="overflow-x-auto">
												<table className="w-full border rounded overflow-hidden text-sm">
													<thead>
														<tr className="bg-muted-foreground/10">
															<th className="py-2 px-2 text-left">Date</th>
															<th className="py-2 px-2 text-left">Reason</th>
															<th className="py-2 px-2 text-left">Status</th>
															<th className="py-2 px-2 text-left">Last Day</th>
															<th className="py-2 px-2 text-left">Feedback</th>
														</tr>
													</thead>
													<tbody>
														{history.map((r, i) => (
															<tr key={i} className="border-t">
																<td className="py-2 px-2">{r.date}</td>
																<td className="py-2 px-2">{r.reason}</td>
																<td className="py-2 px-2">{r.status}</td>
																<td className="py-2 px-2">{r.lastDay}</td>
																<td className="py-2 px-2">{r.feedback}</td>
															</tr>
														))}
													</tbody>
												</table>
											</div>
										)}
										<div className="flex justify-end mt-4">
											<Button size="sm" variant="outline" onClick={exportCSV} disabled={history.length === 0} className="flex items-center gap-2"><FileText className="w-4 h-4" /> Export</Button>
										</div>
									</CardContent>
								</Card>
							</TabsContent>
						</Tabs>
					</div>
				</div>
		);
};

export default ExitRequest;
