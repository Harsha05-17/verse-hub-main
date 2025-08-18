		// ...existing code...
import { useState } from 'react';
import {
	Users,
	UserPlus,
	Calendar,
	Target,
	TrendingUp,
	Award,
	Clock,
	BookOpen,
	MessageSquare,
	Star,
	CheckCircle,
	Plus,
	Search,
	Filter,
	Download,
	Upload
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { StatsCard } from '@/components/ui/stats-card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadCSV, handleFileUpload } from '@/utils/fileUtils';
import { Dialog, DialogContent, DialogHeader, DialogFooter, DialogTitle } from '@/components/ui/dialog';

export default function Mentorship() {
	const [selectedTab, setSelectedTab] = useState('mentees');
	const [searchTerm, setSearchTerm] = useState('');
	const [newMentee, setNewMentee] = useState({ name: '', email: '', studentId: '', department: '', year: 1 });
	const [exportDialogOpen, setExportDialogOpen] = useState(false);
	const [exportFormat, setExportFormat] = useState('csv');
	const [isExporting, setIsExporting] = useState(false);
	const [isUploading, setIsUploading] = useState(false);
	const [isAdding, setIsAdding] = useState(false);
	const [addMenteeModalOpen, setAddMenteeModalOpen] = useState(false);
	const [editMentee, setEditMentee] = useState(null);
	const { mentees, addMentee, updateMentee, addNotification } = useStore();
	const { toast } = useToast();

	// Add 20 mock mentees for dashboard demo
	const mockMentees = [
		{
			id: 'M001', name: 'Alice Johnson', email: 'alice.johnson@example.com', studentId: 'S1001', department: 'Computer Science', year: 2,
			skills: [{ name: 'React', progress: 80 }, { name: 'Algorithms', progress: 60 }], goals: [{ id: 'g1', title: 'Internship', status: 'completed' }]
		},
		{
			id: 'M002', name: 'Bob Smith', email: 'bob.smith@example.com', studentId: 'S1002', department: 'Mathematics', year: 3,
			skills: [{ name: 'Statistics', progress: 70 }, { name: 'Python', progress: 90 }], goals: [{ id: 'g2', title: 'Research Paper', status: 'pending' }]
		},
		{
			id: 'M003', name: 'Carol Lee', email: 'carol.lee@example.com', studentId: 'S1003', department: 'Physics', year: 1,
			skills: [{ name: 'Quantum Mechanics', progress: 50 }, { name: 'Lab Work', progress: 75 }], goals: [{ id: 'g3', title: 'Lab Project', status: 'completed' }]
		},
		{
			id: 'M004', name: 'David Kim', email: 'david.kim@example.com', studentId: 'S1004', department: 'Chemistry', year: 4,
			skills: [{ name: 'Organic Chemistry', progress: 85 }, { name: 'Research', progress: 65 }], goals: [{ id: 'g4', title: 'Thesis', status: 'pending' }]
		},
		{
			id: 'M005', name: 'Eva Brown', email: 'eva.brown@example.com', studentId: 'S1005', department: 'Biology', year: 2,
			skills: [{ name: 'Genetics', progress: 90 }, { name: 'Field Work', progress: 55 }], goals: [{ id: 'g5', title: 'Field Study', status: 'completed' }]
		},
		{
			id: 'M006', name: 'Frank Green', email: 'frank.green@example.com', studentId: 'S1006', department: 'English', year: 1,
			skills: [{ name: 'Writing', progress: 75 }, { name: 'Literature', progress: 80 }], goals: [{ id: 'g6', title: 'Essay', status: 'completed' }]
		},
		{
			id: 'M007', name: 'Grace White', email: 'grace.white@example.com', studentId: 'S1007', department: 'History', year: 3,
			skills: [{ name: 'Research', progress: 60 }, { name: 'Presentation', progress: 70 }], goals: [{ id: 'g7', title: 'Presentation', status: 'pending' }]
		},
		{
			id: 'M008', name: 'Henry Black', email: 'henry.black@example.com', studentId: 'S1008', department: 'Economics', year: 2,
			skills: [{ name: 'Microeconomics', progress: 80 }, { name: 'Excel', progress: 65 }], goals: [{ id: 'g8', title: 'Internship', status: 'completed' }]
		},
		{
			id: 'M009', name: 'Ivy King', email: 'ivy.king@example.com', studentId: 'S1009', department: 'Political Science', year: 4,
			skills: [{ name: 'Debate', progress: 90 }, { name: 'Policy', progress: 70 }], goals: [{ id: 'g9', title: 'Debate Competition', status: 'completed' }]
		},
		{
			id: 'M010', name: 'Jack Young', email: 'jack.young@example.com', studentId: 'S1010', department: 'Philosophy', year: 1,
			skills: [{ name: 'Critical Thinking', progress: 85 }, { name: 'Ethics', progress: 60 }], goals: [{ id: 'g10', title: 'Essay', status: 'pending' }]
		},
		{
			id: 'M011', name: 'Kara Fox', email: 'kara.fox@example.com', studentId: 'S1011', department: 'Computer Science', year: 2,
			skills: [{ name: 'JavaScript', progress: 95 }, { name: 'UI Design', progress: 80 }], goals: [{ id: 'g11', title: 'App Project', status: 'completed' }]
		},
		{
			id: 'M012', name: 'Leo Hunt', email: 'leo.hunt@example.com', studentId: 'S1012', department: 'Mathematics', year: 3,
			skills: [{ name: 'Calculus', progress: 70 }, { name: 'Data Analysis', progress: 90 }], goals: [{ id: 'g12', title: 'Math Olympiad', status: 'pending' }]
		},
		{
			id: 'M013', name: 'Mia Rose', email: 'mia.rose@example.com', studentId: 'S1013', department: 'Physics', year: 1,
			skills: [{ name: 'Astrophysics', progress: 50 }, { name: 'Simulation', progress: 75 }], goals: [{ id: 'g13', title: 'Simulation Project', status: 'completed' }]
		},
		{
			id: 'M014', name: 'Noah Wood', email: 'noah.wood@example.com', studentId: 'S1014', department: 'Chemistry', year: 4,
			skills: [{ name: 'Inorganic Chemistry', progress: 85 }, { name: 'Lab Work', progress: 65 }], goals: [{ id: 'g14', title: 'Lab Thesis', status: 'pending' }]
		},
		{
			id: 'M015', name: 'Olivia Reed', email: 'olivia.reed@example.com', studentId: 'S1015', department: 'Biology', year: 2,
			skills: [{ name: 'Botany', progress: 90 }, { name: 'Field Research', progress: 55 }], goals: [{ id: 'g15', title: 'Botany Field', status: 'completed' }]
		},
		{
			id: 'M016', name: 'Paul Nash', email: 'paul.nash@example.com', studentId: 'S1016', department: 'English', year: 1,
			skills: [{ name: 'Poetry', progress: 75 }, { name: 'Drama', progress: 80 }], goals: [{ id: 'g16', title: 'Poetry Recital', status: 'completed' }]
		},
		{
			id: 'M017', name: 'Quinn Lane', email: 'quinn.lane@example.com', studentId: 'S1017', department: 'History', year: 3,
			skills: [{ name: 'Archiving', progress: 60 }, { name: 'Analysis', progress: 70 }], goals: [{ id: 'g17', title: 'Archive Project', status: 'pending' }]
		},
		{
			id: 'M018', name: 'Ruby Cole', email: 'ruby.cole@example.com', studentId: 'S1018', department: 'Economics', year: 2,
			skills: [{ name: 'Macroeconomics', progress: 80 }, { name: 'Statistics', progress: 65 }], goals: [{ id: 'g18', title: 'Statistics Project', status: 'completed' }]
		},
		{
			id: 'M019', name: 'Sam Bell', email: 'sam.bell@example.com', studentId: 'S1019', department: 'Political Science', year: 4,
			skills: [{ name: 'Policy Analysis', progress: 90 }, { name: 'Public Speaking', progress: 70 }], goals: [{ id: 'g19', title: 'Policy Debate', status: 'completed' }]
		},
		{
			id: 'M020', name: 'Tina Moss', email: 'tina.moss@example.com', studentId: 'S1020', department: 'Philosophy', year: 1,
			skills: [{ name: 'Logic', progress: 85 }, { name: 'Ethics', progress: 60 }], goals: [{ id: 'g20', title: 'Logic Essay', status: 'pending' }]
		}
	];

	// Use mock data for demo if mentees is empty
	const menteeList = mentees && mentees.length > 0 ? mentees : mockMentees;

	 // Bulk selection state for mentees
	 const [selectedMentees, setSelectedMentees] = useState<string[]>([]);

	 // Bulk action handlers
	 const handleSelectMentee = (id: string) => {
		 setSelectedMentees(selectedMentees.includes(id)
			 ? selectedMentees.filter(mid => mid !== id)
			 : [...selectedMentees, id]);
	 };

	 const handleSelectAllMentees = () => {
		 if (selectedMentees.length === menteeList.length) {
			 setSelectedMentees([]);
		 } else {
			 setSelectedMentees(menteeList.map(m => m.id));
		 }
	 };

	 const handleBulkExport = () => {
		 setExportDialogOpen(true);
	 };

	 const handleBulkDelete = () => {
		 setSelectedMentees([]);
		 toast({ title: 'Deleted', description: 'Selected mentees deleted (demo only)', variant: 'destructive' });
	 };
// Add 20 mock sessions for dashboard demo
const mockSessions = Array.from({ length: 20 }, (_, i) => ({
	id: `S${1000 + i}`,
	title: `Mentoring Session ${i + 1}`,
	date: `2025-08-${(i % 28) + 1}`,
	mentee: mockMentees[i % mockMentees.length].name,
	status: i % 2 === 0 ? 'completed' : 'scheduled',
}));

// Add 20 mock goals for dashboard demo
const mockGoals = Array.from({ length: 20 }, (_, i) => ({
	id: `G${1000 + i}`,
	title: `Goal ${i + 1}`,
	description: `Description for goal ${i + 1}`,
	deadline: `2025-09-${(i % 28) + 1}`,
	status: i % 2 === 0 ? 'completed' : 'pending',
	mentee: mockMentees[i % mockMentees.length].name,
}));

// Add 20 mock skills for dashboard demo
const mockSkills = Array.from({ length: 20 }, (_, i) => ({
	name: `Skill ${i + 1}`,
	progress: Math.floor(Math.random() * 100),
	mentee: mockMentees[i % mockMentees.length].name,
}));

// Add 20 mock certifications for dashboard demo
const mockCertifications = Array.from({ length: 20 }, (_, i) => ({
	id: `C${1000 + i}`,
	title: `Certification ${i + 1}`,
	file: `certificate${i + 1}.pdf`,
	mentee: mockMentees[i % mockMentees.length].name,
	date: `2025-07-${(i % 28) + 1}`,
}));

// Use mock data for demo if store is empty
const goalList = mentees && mentees.length > 0 && mentees[0].goals ? mentees[0].goals : mockGoals;
const skillList = mentees && mentees.length > 0 && mentees[0].skills
	? mentees[0].skills.map(s => ({ ...s, mentee: mentees[0].name }))
	: mockSkills;
const sessionList = mockSessions;
const certificationList = mockCertifications;

	const stats = [
		{ title: 'Active Mentees', value: 12, icon: <Users className="h-5 w-5" />, description: 'Currently mentoring', trend: { value: 20.0, isPositive: true }, variant: 'primary' as const },
		{ title: 'Success Rate', value: '94%', icon: <TrendingUp className="h-5 w-5" />, description: 'Goals achieved', trend: { value: 8.5, isPositive: true }, variant: 'success' as const },
		{ title: 'Total Sessions', value: 148, icon: <Calendar className="h-5 w-5" />, description: 'This year', trend: { value: 15.3, isPositive: true }, variant: 'default' as const },
		{ title: 'Avg. Rating', value: '4.8/5.0', icon: <Star className="h-5 w-5" />, description: 'Mentee feedback', trend: { value: 5.2, isPositive: true }, variant: 'primary' as const }
	];

	const handleAddMentee = () => {
		setAddMenteeModalOpen(true);
	};

	const handleSaveMentee = () => {
		if (!newMentee.name || !newMentee.email) {
			toast({ title: "Validation Error", description: "Please fill in required fields", variant: "destructive" });
			return;
		}
		setIsAdding(true);
		setTimeout(() => {
			addMentee({ ...newMentee, skills: [], goals: [] });
			setNewMentee({ name: '', email: '', studentId: '', department: '', year: 1 });
			setIsAdding(false);
			setAddMenteeModalOpen(false);
			toast({ title: "Mentee Added", description: "New mentee has been added successfully", variant: "default" });
		}, 900);
	};

	const handleExportData = () => {
		setExportDialogOpen(true);
	};

	const handleConfirmExport = async () => {
		setIsExporting(true);
		setTimeout(() => {
			setIsExporting(false);
			setExportDialogOpen(false);
			toast({ title: 'Exported', description: `Mentorship data exported as ${exportFormat.toUpperCase()}.` });
		}, 1200);
	};

	const handleScheduleSession = () => {
		toast({ title: "Session Scheduled", description: "Mentoring session has been scheduled", variant: "default" });
	};

	const handleAddGoal = () => {
		if (!mentees.length) return;
		const mentee = mentees[0];
		updateMentee(mentee.id, {
			goals: [
				...(mentee.goals || []),
				{
					id: Math.random().toString(36).slice(2),
					title: 'New Goal',
					description: 'Auto-created goal',
					deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
					status: 'pending'
				}
			]
		});
		toast({ title: 'Goal Added', description: `Added a new goal for ${mentee.name}`, variant: 'default' });
	};

	const handleUploadCertificate = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setIsUploading(true);
		try {
			await new Promise(res => setTimeout(res, 1000));
			setIsUploading(false);
			toast({ title: 'Certificate Uploaded', description: `${file.name} uploaded successfully`, variant: 'default' });
		} catch {
			setIsUploading(false);
			toast({ title: 'Upload Failed', description: 'Could not upload certificate', variant: 'destructive' });
		}
	};

	return (
		<div className="min-h-screen bg-background" aria-label="Mentorship Management Page">
			{/* Hero Section */}
			<div className="relative overflow-hidden bg-gradient-hero border-b" role="banner">
				<div className="absolute inset-0 bg-black/10" />
				<div className="relative container py-12">
					<div className="max-w-4xl mx-auto text-center text-white" tabIndex={0} aria-label="Mentorship Hero">
						<h1 className="text-4xl font-bold mb-4">Mentorship Program</h1>
						<p className="text-lg opacity-90 mb-6">Guide and support students in their academic and professional journey</p>
						<div className="flex flex-wrap justify-center gap-4">
							<Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm" onClick={handleAddMentee} aria-label="Add Mentee" disabled={isAdding}>
								{isAdding ? <span className="animate-spin mr-2 h-4 w-4"><UserPlus /></span> : <UserPlus className="mr-2 h-4 w-4" />}
								Add Mentee
							</Button>
							<Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white" onClick={handleScheduleSession} aria-label="Schedule Session">
								<Calendar className="mr-2 h-4 w-4" />
								Schedule Session
							</Button>
						</div>
					</div>
				</div>
			</div>

			{/* Add/Edit Mentee Modal */}
			<Dialog open={addMenteeModalOpen} onOpenChange={setAddMenteeModalOpen}>
				<DialogContent aria-label="Add Mentee Dialog">
					<DialogHeader>
						<DialogTitle>{editMentee ? 'Edit Mentee' : 'Add Mentee'}</DialogTitle>
					</DialogHeader>
					<div className="space-y-4">
						<Label htmlFor="mentee-name">Name</Label>
						<Input id="mentee-name" value={newMentee.name} onChange={e => setNewMentee({ ...newMentee, name: e.target.value })} aria-label="Mentee Name" required />
						<Label htmlFor="mentee-email">Email</Label>
						<Input id="mentee-email" value={newMentee.email} onChange={e => setNewMentee({ ...newMentee, email: e.target.value })} aria-label="Mentee Email" required />
						<Label htmlFor="mentee-studentId">Student ID</Label>
						<Input id="mentee-studentId" value={newMentee.studentId} onChange={e => setNewMentee({ ...newMentee, studentId: e.target.value })} aria-label="Student ID" />
						<Label htmlFor="mentee-department">Department</Label>
						<Input id="mentee-department" value={newMentee.department} onChange={e => setNewMentee({ ...newMentee, department: e.target.value })} aria-label="Department" />
						<Label htmlFor="mentee-year">Year</Label>
						<Select value={String(newMentee.year)} onValueChange={val => setNewMentee({ ...newMentee, year: Number(val) })}>
							<SelectTrigger id="mentee-year" aria-label="Year">
								<SelectValue placeholder="Select year" />
							</SelectTrigger>
							<SelectContent>
								{[1,2,3,4].map(y => <SelectItem key={y} value={String(y)}>{`Year ${y}`}</SelectItem>)}
							</SelectContent>
						</Select>
					</div>
					<DialogFooter>
						<Button onClick={handleSaveMentee} disabled={isAdding} aria-label="Save Mentee">
							{isAdding ? <span className="animate-spin mr-2 h-4 w-4"><UserPlus /></span> : <UserPlus className="mr-2 h-4 w-4" />}
							{editMentee ? 'Update' : 'Add'}
						</Button>
						<Button variant="outline" onClick={() => setAddMenteeModalOpen(false)} aria-label="Cancel">Cancel</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<div className="container py-8 space-y-8" role="main">
				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" aria-label="Mentorship Stats Grid">
					{stats.map((stat, index) => (
						<StatsCard key={index} {...stat} />
					))}
				</div>

				{/* Main Content */}
				<Card className="shadow-soft" tabIndex={0} aria-label="Mentorship Dashboard">
					<CardHeader>
						<CardTitle className="flex items-center gap-2" aria-label="Mentorship Dashboard Title">
							<Users className="h-5 w-5 text-primary" />
							Mentorship Dashboard
						</CardTitle>
						<CardDescription>Manage mentees, track progress, and schedule sessions</CardDescription>
					</CardHeader>
					<CardContent>
						<Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full" aria-label="Mentorship Tabs">
							<TabsList className="grid w-full grid-cols-5" role="tablist">
								<TabsTrigger value="mentees" aria-label="Mentees Tab">Mentees</TabsTrigger>
								<TabsTrigger value="sessions" aria-label="Sessions Tab">Sessions</TabsTrigger>
								<TabsTrigger value="goals" aria-label="Goals Tab">Goals</TabsTrigger>
								<TabsTrigger value="skills" aria-label="Skills Tab">Skills</TabsTrigger>
								<TabsTrigger value="certifications" aria-label="Certifications Tab">Certifications</TabsTrigger>
							</TabsList>

							{/* Mentees Tab */}
							<TabsContent value="mentees" className="mt-6" aria-label="Mentees Content">
								<div className="space-y-6">
									{/* Bulk Actions Bar */}
									<div className="flex items-center gap-4 mb-2 animate-fade-in" aria-label="Bulk Actions" style={{display: selectedMentees.length > 0 ? 'flex' : 'none'}} tabIndex={0} role="toolbar">
										<span className="font-semibold" aria-live="polite">{selectedMentees.length} selected</span>
										<Button size="sm" variant="outline" onClick={handleBulkExport} aria-label="Bulk Export Selected" className="border-primary text-primary focus:ring-2 focus:ring-primary">
											<Download className="mr-1 h-4 w-4 animate-bounce" /> Export
										</Button>
										<Button size="sm" variant="outline" onClick={handleBulkDelete} aria-label="Bulk Delete Selected" className="border-destructive text-destructive focus:ring-2 focus:ring-destructive">
											Delete
										</Button>
										{/* Summary analytics for selected mentees */}
										<div className="ml-4 flex flex-col gap-1 text-xs text-muted-foreground" aria-label="Selected Analytics">
											<span>Total Skills: {menteeList.filter(m => selectedMentees.includes(m.id)).reduce((acc, m) => acc + m.skills.length, 0)}</span>
											<span>Completed Goals: {menteeList.filter(m => selectedMentees.includes(m.id)).reduce((acc, m) => acc + m.goals.filter(g => g.status === 'completed').length, 0)}</span>
											<span>Departments: {[...new Set(menteeList.filter(m => selectedMentees.includes(m.id)).map(m => m.department))].join(', ')}</span>
										</div>
									</div>
									{/* Summary Analytics for Sessions */}
									<div className="flex flex-wrap gap-4 mb-2" aria-label="Sessions Summary Analytics">
										<div className="bg-primary/10 rounded-lg px-4 py-2 flex items-center gap-2" tabIndex={0} aria-label="Total Sessions">
											<Calendar className="h-4 w-4 text-primary" />
											<span className="font-semibold">Total:</span>
											<span>{sessionList.length}</span>
										</div>
										<div className="bg-success/10 rounded-lg px-4 py-2 flex items-center gap-2" tabIndex={0} aria-label="Completed Sessions">
											<CheckCircle className="h-4 w-4 text-success" />
											<span className="font-semibold">Completed:</span>
											<span>{sessionList.filter(s => s.status === 'completed').length}</span>
										</div>
										<div className="bg-default/10 rounded-lg px-4 py-2 flex items-center gap-2" tabIndex={0} aria-label="Scheduled Sessions">
											<Clock className="h-4 w-4 text-default" />
											<span className="font-semibold">Scheduled:</span>
											<span>{sessionList.filter(s => s.status === 'scheduled').length}</span>
										</div>
									</div>
									{/* Summary Analytics */}
									<div className="flex flex-wrap gap-4 mb-2" aria-label="Mentees Summary Analytics">
										<div className="bg-primary/10 rounded-lg px-4 py-2 flex items-center gap-2" tabIndex={0} aria-label="Total Mentees">
											<Users className="h-4 w-4 text-primary" />
											<span className="font-semibold">Total:</span>
											<span>{menteeList.length}</span>
										</div>
										<div className="bg-success/10 rounded-lg px-4 py-2 flex items-center gap-2" tabIndex={0} aria-label="Completed Goals">
											<CheckCircle className="h-4 w-4 text-success" />
											<span className="font-semibold">Goals Completed:</span>
											<span>{menteeList.reduce((acc, m) => acc + m.goals.filter(g => g.status === 'completed').length, 0)}</span>
										</div>
										<div className="bg-default/10 rounded-lg px-4 py-2 flex items-center gap-2" tabIndex={0} aria-label="Skills Tracked">
											<TrendingUp className="h-4 w-4 text-default" />
											<span className="font-semibold">Skills Tracked:</span>
											<span>{menteeList.reduce((acc, m) => acc + m.skills.length, 0)}</span>
										</div>
									</div>
									<div className="flex justify-between items-center">
										<div className="relative">
											<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
											<Input placeholder="Search mentees..." className="pl-10 w-64" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} aria-label="Search mentees" />
										</div>
										<div className="flex gap-2">
											<Button onClick={handleExportData} aria-label="Export Mentees">
												<Download className="mr-2 h-4 w-4" />
												Export
											</Button>
											<Button onClick={handleAddMentee} aria-label="Add Mentee" disabled={isAdding}>
												{isAdding ? <span className="animate-spin mr-2 h-4 w-4"><UserPlus /></span> : <UserPlus className="mr-2 h-4 w-4" />}
												Add Mentee
											</Button>
										</div>
									</div>
									{/* Export Dialog for Mentees */}
								
									<div className="grid gap-4">
										<div className="flex items-center gap-2 mb-2">
											<input type="checkbox" checked={selectedMentees.length === menteeList.length && menteeList.length > 0} onChange={handleSelectAllMentees} aria-label="Select All Mentees" />
											<span className="text-sm">Select All</span>
										</div>
										{menteeList.map((mentee) => (
											<Card key={mentee.id} className={`transition-all duration-300 ease-in-out hover:shadow-lg focus-within:ring-2 focus-within:ring-primary ${selectedMentees.includes(mentee.id) ? 'ring-2 ring-primary' : ''}`}>
												<CardContent className="p-6">
													<div className="flex items-start justify-between mb-4">
														<div className="flex items-center gap-4">
															<input type="checkbox" checked={selectedMentees.includes(mentee.id)} onChange={() => handleSelectMentee(mentee.id)} aria-label={`Select ${mentee.name}`} />
															<Avatar>
																<AvatarFallback>{mentee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
															</Avatar>
															<div>
																<h4 className="font-semibold">{mentee.name}</h4>
																<p className="text-sm text-muted-foreground">{mentee.email}</p>
																<p className="text-sm text-muted-foreground">{mentee.department} • Year {mentee.year}</p>
															</div>
														</div>
														<Badge>{mentee.studentId}</Badge>
													</div>
													<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
														<div>
															<h5 className="font-medium mb-2">Skills Progress</h5>
															<div className="space-y-2">
																{mentee.skills.map((skill, index) => (
																	<div key={index} className="flex items-center justify-between">
																		<span className="text-sm">{skill.name}</span>
																		<div className="flex items-center gap-2">
																			<Progress value={skill.progress} className="w-20 h-2" />
																			<span className="text-xs text-muted-foreground w-8">{skill.progress}%</span>
																		</div>
																	</div>
																))}
															</div>
														</div>
														<div>
															<h5 className="font-medium mb-2">Goals</h5>
															<div className="space-y-1">
																{mentee.goals.map((goal) => (
																	<div key={goal.id} className="flex items-center gap-2">
																		<CheckCircle className={`h-4 w-4 ${goal.status === 'completed' ? 'text-green-600' : 'text-gray-400'}`} />
																		<span className="text-sm">{goal.title}</span>
																	</div>
																))}
															</div>
														</div>
													</div>
												</CardContent>
											</Card>
										))}
									</div>
								</div>
							</TabsContent>

							{/* Sessions Tab */}
							<TabsContent value="sessions" className="mt-6" aria-label="Sessions Content">
								<div className="space-y-6">
									{/* Summary Analytics for Sessions */}
									<div className="flex flex-wrap gap-4 mb-2 animate-fade-in" aria-label="Sessions Summary Analytics" tabIndex={0} role="region">
										<div className="bg-primary/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Total Sessions">
											<Calendar className="h-4 w-4 text-primary animate-bounce" />
											<span className="font-semibold">Total:</span>
											<span>{sessionList.length}</span>
										</div>
										<div className="bg-success/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Completed Sessions">
											<CheckCircle className="h-4 w-4 text-success" />
											<span className="font-semibold">Completed:</span>
											<span>{sessionList.filter(s => s.status === 'completed').length}</span>
										</div>
										<div className="bg-default/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Scheduled Sessions">
											<Clock className="h-4 w-4 text-default" />
											<span className="font-semibold">Scheduled:</span>
											<span>{sessionList.filter(s => s.status === 'scheduled').length}</span>
										</div>
										<div className="bg-info/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Unique Mentees">
											<Users className="h-4 w-4 text-info" />
											<span className="font-semibold">Mentees:</span>
											<span>{[...new Set(sessionList.map(s => s.mentee))].length}</span>
										</div>
									</div>
									<div className="flex justify-between items-center">
										<h3 className="text-lg font-semibold">Session Management</h3>
										<div className="flex gap-2">
											<Button onClick={() => {
												setIsExporting(true);
												setTimeout(() => {
													setIsExporting(false);
													toast({ title: 'Exported', description: 'Sessions exported (demo only).' });
												}, 1200);
											}} aria-label="Export Sessions" className="focus:ring-2 focus:ring-primary">
												{isExporting ? <span className="animate-spin mr-2 h-4 w-4"><Download /></span> : <Download className="mr-2 h-4 w-4 animate-bounce" />}
												Export
											</Button>
											<Button onClick={handleScheduleSession} className="focus:ring-2 focus:ring-info">
												<Plus className="mr-2 h-4 w-4" />
												Schedule Session
											</Button>
										</div>
									</div>
									{/* Export Dialog for Sessions */}
									<Dialog open={exportDialogOpen && selectedTab === 'sessions'} onOpenChange={setExportDialogOpen}>
										<DialogContent aria-label="Export Sessions Dialog">
											<DialogHeader>
												<DialogTitle>Export Sessions Data</DialogTitle>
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
									<div className="grid gap-4">
										{sessionList.map(session => (
											<Card key={session.id}>
												<CardContent className="p-4 flex justify-between items-center">
													<div>
														<div className="font-semibold">{session.title}</div>
														<div className="text-sm text-muted-foreground">{session.date} • {session.mentee}</div>
													</div>
													<Badge variant={session.status === 'completed' ? 'default' : 'secondary'}>{session.status}</Badge>
												</CardContent>
											</Card>
										))}
									</div>
								</div>
							</TabsContent>

							{/* Goals Tab */}
							<TabsContent value="goals" className="mt-6" aria-label="Goals Content">
								<div className="space-y-6">
									{/* Summary Analytics for Goals */}
									<div className="flex flex-wrap gap-4 mb-2 animate-fade-in" aria-label="Goals Summary Analytics" tabIndex={0} role="region">
										<div className="bg-primary/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Total Goals">
											<Target className="h-4 w-4 text-primary animate-bounce" />
											<span className="font-semibold">Total:</span>
											<span>{goalList.length}</span>
										</div>
										<div className="bg-success/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Completed Goals">
											<CheckCircle className="h-4 w-4 text-success" />
											<span className="font-semibold">Completed:</span>
											<span>{goalList.filter(g => g.status === 'completed').length}</span>
										</div>
										<div className="bg-default/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Pending Goals">
											<Clock className="h-4 w-4 text-default" />
											<span className="font-semibold">Pending:</span>
											<span>{goalList.filter(g => g.status === 'pending').length}</span>
										</div>
										<div className="bg-info/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Unique Mentees">
											<Users className="h-4 w-4 text-info" />
											<span className="font-semibold">Mentees:</span>
											<span>{[...new Set(goalList.map(g => g.mentee))].length}</span>
										</div>
									</div>
									<div className="flex justify-between items-center">
										<h3 className="text-lg font-semibold">Goal Tracking</h3>
										<div className="flex gap-2">
											<Button onClick={() => {
												setIsExporting(true);
												setTimeout(() => {
													setIsExporting(false);
													toast({ title: 'Exported', description: 'Goals exported (demo only).' });
												}, 1200);
											}} aria-label="Export Goals" className="focus:ring-2 focus:ring-primary">
												{isExporting ? <span className="animate-spin mr-2 h-4 w-4"><Download /></span> : <Download className="mr-2 h-4 w-4 animate-bounce" />}
												Export
											</Button>
											<Button onClick={handleAddGoal} className="focus:ring-2 focus:ring-info">
												<Target className="mr-2 h-4 w-4" />
												Add Goal
											</Button>
										</div>
									</div>
									{/* Export Dialog for Goals */}
									<Dialog open={exportDialogOpen && selectedTab === 'goals'} onOpenChange={setExportDialogOpen}>
										<DialogContent aria-label="Export Goals Dialog">
											<DialogHeader>
												<DialogTitle>Export Goals Data</DialogTitle>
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
									<div className="grid gap-4">
										{goalList.map(goal => (
											<Card key={goal.id}>
												<CardContent className="p-4 flex justify-between items-center">
													<div>
														<div className="font-semibold">{goal.title}</div>
														<div className="text-sm text-muted-foreground">{goal.deadline} • {goal.mentee}</div>
														<div className="text-xs text-muted-foreground">{goal.description}</div>
													</div>
													<Badge variant={goal.status === 'completed' ? 'default' : 'secondary'}>{goal.status}</Badge>
												</CardContent>
											</Card>
										))}
									</div>
								</div>
							</TabsContent>

							{/* Skills Tab */}
							<TabsContent value="skills" className="mt-6" aria-label="Skills Content">
								<div className="space-y-6">
									{/* Summary Analytics for Skills */}
									<div className="flex flex-wrap gap-4 mb-2 animate-fade-in" aria-label="Skills Summary Analytics" tabIndex={0} role="region">
										<div className="bg-primary/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Total Skills">
											<TrendingUp className="h-4 w-4 text-primary animate-bounce" />
											<span className="font-semibold">Total:</span>
											<span>{skillList.length}</span>
										</div>
										<div className="bg-success/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Avg. Progress">
											<Award className="h-4 w-4 text-success" />
											<span className="font-semibold">Avg. Progress:</span>
											<span>{Math.round(skillList.reduce((acc, s) => acc + s.progress, 0) / skillList.length)}%</span>
										</div>
										<div className="bg-info/10 rounded-lg px-4 py-2 flex items-center gap-2" aria-label="Unique Mentees">
											<Users className="h-4 w-4 text-info" />
											<span className="font-semibold">Mentees:</span>
											<span>{[...new Set(skillList.map(s => s.mentee))].length}</span>
										</div>
									</div>
									<div className="flex justify-between items-center">
										<h3 className="text-lg font-semibold">Skill Development</h3>
										<Button onClick={() => {
											setIsExporting(true);
											setTimeout(() => {
												setIsExporting(false);
												toast({ title: 'Exported', description: 'Skills exported (demo only).' });
											}, 1200);
										}} aria-label="Export Skills" className="focus:ring-2 focus:ring-primary">
											{isExporting ? <span className="animate-spin mr-2 h-4 w-4"><Download /></span> : <Download className="mr-2 h-4 w-4 animate-bounce" />}
											Export
										</Button>
									</div>
									{/* Export Dialog for Skills */}
									<Dialog open={exportDialogOpen && selectedTab === 'skills'} onOpenChange={setExportDialogOpen}>
										<DialogContent aria-label="Export Skills Dialog">
											<DialogHeader>
												<DialogTitle>Export Skills Data</DialogTitle>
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
									<div className="grid gap-4">
										{skillList.map((skill, idx) => (
											<Card key={idx}>
												<CardContent className="p-4 flex justify-between items-center">
													<div>
														<div className="font-semibold">{skill.name}</div>
														<div className="text-sm text-muted-foreground">{mockMentees[idx % mockMentees.length].name}</div>
													</div>
													<Progress value={skill.progress} className="w-24 h-2" />
													<span className="text-xs text-muted-foreground w-8">{skill.progress}%</span>
												</CardContent>
											</Card>
										))}
									</div>
								</div>
							</TabsContent>

							{/* Certifications Tab */}
							<TabsContent value="certifications" className="mt-6" aria-label="Certifications Content">
								<div className="space-y-6">
									<div className="flex justify-between items-center">
										<h3 className="text-lg font-semibold">Certifications</h3>
										<div className="flex gap-2">
											<Button onClick={handleExportData} aria-label="Export Certifications">
												<Download className="mr-2 h-4 w-4" />
												Export
											</Button>
											<Button asChild disabled={isUploading} aria-label="Upload Certificate">
												<label>
													{isUploading ? <span className="animate-spin mr-2 h-4 w-4"><Upload /></span> : <Upload className="mr-2 h-4 w-4" />}
													Upload Certificate
													<input type="file" className="hidden" onChange={handleUploadCertificate} />
												</label>
											</Button>
										</div>
									</div>
									{/* Export Dialog for Certifications */}
									<Dialog open={exportDialogOpen && selectedTab === 'certifications'} onOpenChange={setExportDialogOpen}>
										<DialogContent aria-label="Export Certifications Dialog">
											<DialogHeader>
												<DialogTitle>Export Certifications Data</DialogTitle>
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
									<div className="grid gap-4 mt-4">
										{certificationList.map(cert => (
											<Card key={cert.id}>
												<CardContent className="p-4 flex justify-between items-center">
													<div>
														<div className="font-semibold">{cert.title}</div>
														<div className="text-sm text-muted-foreground">{cert.date} • {cert.mentee}</div>
														<div className="text-xs text-muted-foreground">{cert.file}</div>
													</div>
													<Badge variant="default">Uploaded</Badge>
												</CardContent>
											</Card>
										))}
									</div>
								</div>
							</TabsContent>
						</Tabs>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
