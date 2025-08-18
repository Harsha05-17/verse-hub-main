import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '../../components/ui/avatar';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/tabs';
import { User, Edit2, Mail, Briefcase, Phone, Info } from 'lucide-react';
import { useStore } from '../../store/useStore';


const FacultyProfile: React.FC = () => {
	const user = useStore(s => s.user);
	const facultyList = useStore(s => s.faculty);
	const updateSettings = useStore(s => s.updateSettings);
	const [profile, setProfile] = useState(user);
	const [editing, setEditing] = useState(false);
	const [submitted, setSubmitted] = useState(false);

	// Find faculty profile for current user
	const faculty = facultyList.find(f => f.email === user?.email);

	function handleSave() {
		// In a real app, update both user and faculty store
		setEditing(false);
		setSubmitted(true);
		setTimeout(() => setSubmitted(false), 2000);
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
			<div className="min-h-screen bg-background animate-fade-in flex flex-col">
				<header className="py-10 text-center bg-gradient-to-r from-primary to-secondary border-b shadow-lg animate-fade-in">
					<h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg flex items-center justify-center gap-2">
						<User className="w-8 h-8 text-white/80" /> My Profile
					</h1>
					<div className="text-lg text-white/90">Manage your faculty profile and settings</div>
				</header>
				<div className="container py-10 flex-1">
					<Tabs defaultValue="profile" className="w-full max-w-3xl mx-auto">
						  <TabsList className="mb-6 flex gap-2 w-full">
							<TabsTrigger value="profile"><User className="w-4 h-4 mr-1" /> Profile</TabsTrigger>
						</TabsList>
						<TabsContent value="profile">
							<Card className="animate-fade-in shadow-xl border-2 border-primary/10">
								<CardHeader className="flex flex-row items-center gap-3 pb-2">
									<Avatar className="h-20 w-20 border-4 border-primary/30 shadow-md">
										<AvatarImage src={faculty.avatar} alt={faculty.name} />
										<AvatarFallback>{faculty.name[0]}</AvatarFallback>
									</Avatar>
									<div>
										<CardTitle className="flex items-center gap-2 text-2xl font-bold">
											{faculty.name}
											<span className="ml-2 text-xs px-2 py-1 rounded bg-primary/10 text-primary font-semibold">{faculty.department}</span>
										</CardTitle>
										<CardDescription className="flex items-center gap-2 text-base text-muted-foreground">
											<Briefcase className="w-4 h-4" /> {faculty.position}
										</CardDescription>
									</div>
								</CardHeader>
								<CardContent className="space-y-6 pt-0">
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<div className="space-y-2">
											<div className="flex items-center gap-2 text-base"><Mail className="w-4 h-4 text-primary" /> <span>{faculty.email}</span></div>
											<div className="flex items-center gap-2 text-base"><Phone className="w-4 h-4 text-primary" /> <span>{faculty.phone}</span></div>
										</div>
										<div className="space-y-2">
											<div className="flex items-center gap-2 text-base"><Info className="w-4 h-4 text-primary" /> <span>{((faculty as any)?.bio ? String((faculty as any).bio) : <span className="text-muted-foreground">No bio provided.</span>)}</span></div>
										</div>
									</div>
									<div className="border-t pt-6 mt-4">
										{/* Additional Features */}
										<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
											<div>
												<div className="font-semibold mb-1 text-primary">Research Interests</div>
												<ul className="list-disc pl-5 text-sm text-muted-foreground">
													<li>Artificial Intelligence</li>
													<li>Data Science</li>
													<li>Machine Learning</li>
													<li>Educational Technology</li>
												</ul>
											</div>
											<div>
												<div className="font-semibold mb-1 text-primary">Courses Taught</div>
												<ul className="list-disc pl-5 text-sm text-muted-foreground">
													<li>Calculus I</li>
													<li>Physics</li>
													<li>Chemistry</li>
													<li>Computer Science</li>
												</ul>
											</div>
										</div>
										<div className="mb-6">
											<div className="font-semibold mb-1 text-primary">Publications</div>
											<ul className="list-disc pl-5 text-sm text-muted-foreground">
												<li>Johnson, A. (2023). Advances in AI. <i>Journal of AI Research</i>.</li>
												<li>Smith, B. (2022). Data Science in Education. <i>EdTech Review</i>.</li>
												<li>Kim, D. (2021). Machine Learning Trends. <i>ML Journal</i>.</li>
											</ul>
										</div>
										<div className="mb-6">
											<div className="font-semibold mb-1 text-primary">Social Links</div>
											<div className="flex gap-4">
												<a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Scholar</a>
												<a href="https://orcid.org" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline">ORCID</a>
												<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-blue-800 hover:underline">LinkedIn</a>
											</div>
										</div>
										{editing ? (
											<div className="space-y-4">
																		<div className="flex items-center gap-2">
																			<User className="w-4 h-4 text-primary" />
																			<Input type="text" placeholder="Name" value={profile?.name || ''} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
																		</div>
																		<div className="flex items-center gap-2">
																			<Mail className="w-4 h-4 text-primary" />
																			<Input type="email" placeholder="Email" value={profile?.email || ''} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
																		</div>
																		<div className="flex items-center gap-2">
																			<Briefcase className="w-4 h-4 text-primary" />
																			<Input type="text" placeholder="Department" value={profile?.department || ''} onChange={e => setProfile(p => ({ ...p, department: e.target.value }))} />
																		</div>
																		<div className="flex items-center gap-2">
																			<Briefcase className="w-4 h-4 text-primary" />
																			<Input type="text" placeholder="Position" value={(profile as any)?.position || (faculty as any)?.position || ''} onChange={e => setProfile(p => ({ ...p, position: e.target.value }))} />
																		</div>
																		<div className="flex items-center gap-2">
																			<Phone className="w-4 h-4 text-primary" />
																			<Input type="text" placeholder="Phone" value={profile?.phone || ''} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} />
																		</div>
																		<Textarea placeholder="Bio" value={(profile as any)?.bio || (faculty as any)?.bio || ''} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
																		<div className="flex gap-2">
																			<Button onClick={handleSave} className="w-32 flex items-center gap-2"><Edit2 className="w-4 h-4" />Save</Button>
																			<Button variant="outline" onClick={() => setEditing(false)} className="w-32">Cancel</Button>
																		</div>
											</div>
										) : (
																<div className="flex justify-end">
																	<Button size="sm" variant="outline" onClick={() => setEditing(true)} className="flex items-center gap-2"><Edit2 className="w-4 h-4" />Edit Profile</Button>
																</div>
										)}
										{submitted && <div className="text-green-600 mt-2">Profile updated successfully!</div>}
									</div>
								</CardContent>
							</Card>
						</TabsContent>
					</Tabs>
				</div>
				<footer className="w-full text-center text-xs text-muted-foreground py-6 mt-auto opacity-80">
					&copy; {new Date().getFullYear()} FacultyVerse. All rights reserved.
				</footer>
			</div>
		);
};

export default FacultyProfile;
