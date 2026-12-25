import { useState, useRef, type ChangeEvent } from 'react';
import { User, Save, Upload, Users, BookOpen, Key, Download, Trash2, Activity, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';



import { useStore } from '@/store/useStore';
import { useMemo } from 'react';

const activityIcons: Record<string, JSX.Element> = {
	login: <Activity className="h-4 w-4 text-primary" />,
	password: <Key className="h-4 w-4 text-yellow-500" />,
	faculty: <Users className="h-4 w-4 text-blue-500" />,
	publication: <BookOpen className="h-4 w-4 text-green-500" />,
	error: <Activity className="h-4 w-4 text-red-500" />,
	default: <Activity className="h-4 w-4 text-muted-foreground" />,
};




export default function AdminProfile() {

	const user = useStore((s) => s.user);
	const faculty = useStore((s) => s.faculty);
	const publications = useStore((s) => s.publications);
	const activityLog = useStore((s) => s.activityLog);
	const adminStats = [
		{ icon: <Users className="h-6 w-6 text-primary" />, value: faculty.length, label: 'Faculty' },
		{ icon: <BookOpen className="h-6 w-6 text-primary" />, value: publications.length, label: 'Publications' },
		{ icon: <Activity className="h-6 w-6 text-primary" />, value: 7, label: 'Active Projects' },
		{ icon: <ShieldCheck className="h-6 w-6 text-primary" />, value: 3, label: 'Roles' },
	];
	const recentActivity = useMemo(() =>
		activityLog.map(item => ({
			...item,
			icon: activityIcons[item.type] || activityIcons.default,
		})),
		[activityLog]
	);

	const [profileData, setProfileData] = useState({
		name: user?.name || '',
		email: user?.email || '',
		department: user?.department || '',
		phone: user?.phone || '',
		address: user?.address || '',
		bio: user?.bio || '',
		linkedin: '',
		twitter: '',
		website: '',
	});
	const [avatarPreview, setAvatarPreview] = useState(user?.avatar || '');
	const [deactivateConfirm, setDeactivateConfirm] = useState(false);
	const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
	const [showPassword, setShowPassword] = useState(false);
	const [passwordStrength, setPasswordStrength] = useState(0);
	const [tab, setTab] = useState('profile');
	const fileInputRef = useRef<HTMLInputElement | null>(null);

		const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
			const file = e.target.files?.[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = () => {\n\t\t\t\t\tconst result = reader.result;\n\t\t\t\t\tif (typeof result === 'string') setAvatarPreview(result);\n\t\t\t\t};
				reader.readAsDataURL(file);
			}
		};
		const handleSaveProfile = () => {};
		const handleDownloadProfile = () => {};
		const handleDeactivateAccount = () => {};
		const handleChangePassword = () => {};
		const handlePasswordInput = (e: ChangeEvent<HTMLInputElement>) => {
			const val = e.target.value;
			setPasswordData({ ...passwordData, new: val });
			let score = 0;
			if (val.length > 7) score++;
			if (/[A-Z]/.test(val)) score++;
			if (/[0-9]/.test(val)) score++;
			if (/[^A-Za-z0-9]/.test(val)) score++;
			setPasswordStrength(score);
		};

		return (
			<div className="min-h-screen bg-background">
				{/* Banner/Header - matches Settings */}
				<header className="py-8 text-center bg-gradient-hero border-b">
					<h1 className="text-4xl font-bold mb-2 text-white">Admin Profile</h1>
					<p className="text-lg opacity-90 mb-4 text-white">View and update your profile, security, and activity</p>
				</header>
				<div className="container py-8">
					<Card className="shadow-soft">
						<CardContent className="p-0">
							{/* Stats */}
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 pb-0">
								{adminStats.map((stat, i) => (
									<Card key={i} className="text-center">
										<CardContent className="py-6 flex flex-col items-center">
											{stat.icon}
											<div className="text-2xl font-bold mt-2">{stat.value}</div>
											<div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
										</CardContent>
									</Card>
								))}
							</div>
							{/* Main Content Tabs */}
							<Tabs value={tab} onValueChange={setTab} className="w-full">
								<TabsList className="grid w-full grid-cols-2 rounded-none border-b mt-6">
									<TabsTrigger value="profile">Profile</TabsTrigger>
									<TabsTrigger value="activity">Activity</TabsTrigger>
								</TabsList>
								<TabsContent value="profile" className="p-6 space-y-6">
									{/* Profile tab content: Card, Managed Faculty, Publications */}
									<Card className="max-w-2xl mx-auto">
										<CardHeader>
											<CardTitle className="text-lg flex items-center gap-2"><User className="h-5 w-5" />Profile</CardTitle>
											<CardDescription>Update your profile information</CardDescription>
										</CardHeader>
										<CardContent className="space-y-4">
											<div className="flex items-center gap-4">
												<div className="relative group">
													<Avatar className="h-20 w-20">
														<AvatarImage src={avatarPreview} alt={profileData.name} />
														<AvatarFallback>{profileData.name?.[0] || 'A'}</AvatarFallback>
													</Avatar>
													<Button
														type="button"
														variant="ghost"
														size="icon"
														className="absolute bottom-0 right-0 bg-white/80 hover:bg-white"
														onClick={() => fileInputRef.current?.click()}
													>
														<Upload className="h-4 w-4 text-primary" />
													</Button>
													<input
														ref={fileInputRef}
														type="file"
														accept="image/*"
														className="hidden"
														onChange={handleAvatarChange}
													/>
												</div>
												<div className="flex-1">
													<Label htmlFor="name">Name</Label>
													<Input id="name" value={profileData.name} onChange={e => setProfileData({ ...profileData, name: e.target.value })} />
												</div>
											</div>
											<div className="space-y-2">
												<Label htmlFor="email">Email</Label>
												<Input id="email" value={profileData.email} onChange={e => setProfileData({ ...profileData, email: e.target.value })} />
											</div>
											<div className="space-y-2">
												<Label htmlFor="department">Department</Label>
												<Input id="department" value={profileData.department} onChange={e => setProfileData({ ...profileData, department: e.target.value })} />
											</div>
											<div className="space-y-2">
												<Label htmlFor="phone">Phone</Label>
												<Input id="phone" value={profileData.phone} onChange={e => setProfileData({ ...profileData, phone: e.target.value })} />
											</div>
											<div className="space-y-2">
												<Label htmlFor="address">Address</Label>
												<Input id="address" value={profileData.address} onChange={e => setProfileData({ ...profileData, address: e.target.value })} />
											</div>
											<div className="space-y-2">
												<Label htmlFor="bio">Bio</Label>
												<Textarea id="bio" value={profileData.bio} onChange={e => setProfileData({ ...profileData, bio: e.target.value })} />
											</div>
											<div className="space-y-2">
												<Label>Social Links</Label>
												<div className="flex gap-2">
													<Input placeholder="LinkedIn" value={profileData.linkedin} onChange={e => setProfileData({ ...profileData, linkedin: e.target.value })} />
													<Input placeholder="Twitter" value={profileData.twitter} onChange={e => setProfileData({ ...profileData, twitter: e.target.value })} />
													<Input placeholder="Website" value={profileData.website} onChange={e => setProfileData({ ...profileData, website: e.target.value })} />
												</div>
											</div>
											<div className="flex gap-2 mt-2">
												<Button variant="outline" onClick={handleDownloadProfile}><Download className="mr-2 h-4 w-4" />Download Profile</Button>
												<Button variant="destructive" onClick={() => setDeactivateConfirm(true)}><Trash2 className="mr-2 h-4 w-4" />Deactivate Account</Button>
											</div>
											{deactivateConfirm && (
												<div className="bg-muted p-4 rounded flex flex-col gap-2">
													<span>Are you sure you want to deactivate your account?</span>
													<div className="flex gap-2">
														<Button variant="destructive" onClick={handleDeactivateAccount}>Yes, Deactivate</Button>
														<Button variant="outline" onClick={() => setDeactivateConfirm(false)}>Cancel</Button>
													</div>
												</div>
											)}
											<Button onClick={handleSaveProfile}><Save className="mr-2 h-4 w-4" />Save Changes</Button>
										</CardContent>
									</Card>
									{/* Password Change Card */}
									<Card className="mt-6 max-w-2xl mx-auto">
										<CardHeader>
											<CardTitle className="text-base flex items-center gap-2"><Key className="h-4 w-4" />Change Password</CardTitle>
										</CardHeader>
										<CardContent className="space-y-3">
											<div className="space-y-2">
												<Label htmlFor="current-password">Current Password</Label>
												<Input id="current-password" type={showPassword ? 'text' : 'password'} value={passwordData.current} onChange={e => setPasswordData({ ...passwordData, current: e.target.value })} />
											</div>
											<div className="space-y-2">
												<Label htmlFor="new-password">New Password</Label>
												<Input id="new-password" type={showPassword ? 'text' : 'password'} value={passwordData.new} onChange={handlePasswordInput} />
												<div className="flex items-center gap-2 mt-1">
													<div className={`h-2 w-24 rounded-full ${passwordStrength >= 3 ? 'bg-green-500' : passwordStrength === 2 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
													<span className="text-xs text-muted-foreground">
														{passwordStrength === 0 && 'Very Weak'}
														{passwordStrength === 1 && 'Weak'}
														{passwordStrength === 2 && 'Medium'}
														{passwordStrength >= 3 && 'Strong'}
													</span>
												</div>
											</div>
											<div className="space-y-2">
												<Label htmlFor="confirm-password">Confirm New Password</Label>
												<Input id="confirm-password" type={showPassword ? 'text' : 'password'} value={passwordData.confirm} onChange={e => setPasswordData({ ...passwordData, confirm: e.target.value })} />
											</div>
											<Button onClick={handleChangePassword}><Key className="mr-2 h-4 w-4" />Change Password</Button>
										</CardContent>
									</Card>
									{/* Managed Faculty List */}
									<Card className="mt-6 max-w-2xl mx-auto">
										<CardHeader>
											<CardTitle className="text-base flex items-center gap-2"><Users className="h-4 w-4" />Managed Faculty</CardTitle>
										</CardHeader>
										<CardContent className="space-y-2">
											<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
												{faculty.map(f => (
													<div key={f.id} className="flex items-center gap-3 p-2 border rounded">
														<Avatar className="h-8 w-8"><AvatarImage src={f.avatar} alt={f.name} /><AvatarFallback>{f.name[0]}</AvatarFallback></Avatar>
														<div className="flex-1">
															<div className="font-medium">{f.name}</div>
															<div className="text-xs text-muted-foreground">{f.department}</div>
														</div>
														<Badge variant="outline">{f.status}</Badge>
													</div>
												))}
											</div>
										</CardContent>
									</Card>
									{/* Recent Publications */}
									<Card className="mt-6 max-w-2xl mx-auto">
										<CardHeader>
											<CardTitle className="text-base flex items-center gap-2"><BookOpen className="h-4 w-4" />Recent Publications</CardTitle>
										</CardHeader>
										<CardContent className="space-y-2">
											<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
												{publications.slice(0, 4).map(pub => (
													<div key={pub.id} className="p-2 border rounded">
														<div className="font-medium">{pub.title}</div>
														<div className="text-xs text-muted-foreground">{pub.journal} ({pub.year})</div>
														<div className="text-xs">Status: {pub.status}</div>
													</div>
												))}
											</div>
										</CardContent>
									</Card>
								</TabsContent>
								<TabsContent value="activity" className="p-6 space-y-6">
									<Card className="max-w-3xl mx-auto">
										<CardHeader>
											<CardTitle className="text-base flex items-center gap-2"><Activity className="h-4 w-4" />Recent Activity</CardTitle>
											<CardDescription>See your recent actions and security events</CardDescription>
										</CardHeader>
										<CardContent className="space-y-6">
											{/* Timeline style */}
											<div className="space-y-4">
												{recentActivity.map((item) => (
													<div key={item.id} className="flex items-center gap-4">
														<div>{item.icon}</div>
														<div className="flex-1">
															<div className="font-medium flex items-center gap-2">
																{item.label}
																{item.detail && <span className="text-xs text-muted-foreground">{item.detail}</span>}
															</div>
															<div className="text-xs text-muted-foreground">{item.time}</div>
														</div>
														<Badge variant={item.status === 'success' ? 'default' : item.status === 'error' ? 'destructive' : 'outline'}>{item.status.charAt(0).toUpperCase() + item.status.slice(1)}</Badge>
													</div>
												))}
											</div>
											{/* Table style for desktop */}
											<div className="hidden md:block mt-8">
												<table className="w-full text-sm border rounded overflow-hidden">
													<thead>
														<tr className="bg-muted">
															<th className="p-2 text-left">Event</th>
															<th className="p-2 text-left">Detail</th>
															<th className="p-2 text-left">Time</th>
															<th className="p-2 text-left">Status</th>
														</tr>
													</thead>
													<tbody>
														{recentActivity.map(item => (
															<tr key={item.id} className="border-b last:border-0">
																<td className="p-2 flex items-center gap-2">{item.icon}{item.label}</td>
																<td className="p-2">{item.detail}</td>
																<td className="p-2">{item.time}</td>
																<td className="p-2"><Badge variant={item.status === 'success' ? 'default' : item.status === 'error' ? 'destructive' : 'outline'}>{item.status.charAt(0).toUpperCase() + item.status.slice(1)}</Badge></td>
															</tr>
														))}
													</tbody>
												</table>
											</div>
										</CardContent>
									</Card>
									<Card className="max-w-3xl mx-auto">
										<CardHeader>
											<CardTitle className="text-base flex items-center gap-2"><ShieldCheck className="h-4 w-4" />Account Info</CardTitle>
										</CardHeader>
										<CardContent className="space-y-2">
											<div className="flex items-center gap-2">
												<Badge variant="outline">Role: {user?.role || 'admin'}</Badge>
												<Badge variant="outline">Status: Active</Badge>
											</div>
											<div className="text-xs text-muted-foreground">Last login: Today, 09:12 AM</div>
											<div className="text-xs text-muted-foreground">Account created: Jan 2020</div>
											<div className="text-xs text-muted-foreground">Two-Factor Auth: <span className="font-semibold text-green-600">Enabled</span></div>
										</CardContent>
									</Card>
								</TabsContent>
							</Tabs>
						</CardContent>
					</Card>
				</div>
			</div>
		);
	}
