import { useState } from 'react';
import {
	Settings as SettingsIcon,
	User,
	Lock,
	Bell,
	Palette,
	Shield,
	ShieldCheck,
	Globe,
	Monitor,
	Smartphone,
	Key,
	Eye,
	EyeOff,
	Save,
	Upload,
	Download,
	Trash2,
	AlertCircle,
	CheckCircle,
	Sun,
	Moon,
	Accessibility,
	Import,
	LogIn
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { validatePassword, downloadMockFile, handleFileUpload } from '@/utils/fileUtils';

export default function AdminSettings() {

	const { user, theme, toggleTheme, settings, updateSettings } = useStore();
	const { toast } = useToast();

	const [selectedTab, setSelectedTab] = useState('preferences');
	const [showPassword, setShowPassword] = useState(false);
	const [passwordStrength, setPasswordStrength] = useState(0);
	const [importedSettings, setImportedSettings] = useState('');
	const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
	const [profileData, setProfileData] = useState({
		name: settings.profile.name,
		email: settings.profile.email,
		department: settings.profile.department,
		bio: settings.profile.bio
	});
	const [highContrast, setHighContrast] = useState(settings.preferences.highContrast ?? false);
	const [customPalette, setCustomPalette] = useState(settings.preferences.themeColor ?? '#6366f1');
	const [fontChoice, setFontChoice] = useState(settings.preferences.fontChoice ?? 'system');

	const securityEvents = [
		{ id: 1, event: 'Password changed', timestamp: '2024-11-20 10:30 AM', device: 'Admin Console - Chrome', location: 'University Campus', status: 'success' },
		{ id: 2, event: 'Login from new device', timestamp: '2024-11-19 03:45 PM', device: 'Windows PC - Edge', location: 'Remote', status: 'success' },
		{ id: 3, event: 'Failed login attempt', timestamp: '2024-11-18 09:12 AM', device: 'Unknown', location: 'Unknown', status: 'error' }
	];

	const connectedDevices = [
		{ id: 1, name: 'Admin Console', type: 'computer', browser: 'Chrome', lastActive: 'Today, 10:30 AM', location: 'University Campus', isCurrent: true },
		{ id: 2, name: 'Windows PC', type: 'computer', browser: 'Edge', lastActive: 'Yesterday, 3:45 PM', location: 'Remote', isCurrent: false }
	];

	const handleSaveProfile = () => {
		updateSettings('profile', profileData);
		toast({ title: 'Profile Updated', description: 'Profile information has been saved successfully', variant: 'default' });
	};

		const handleChangePassword = () => {
			if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
				toast({ title: 'Validation Error', description: 'Please fill in all password fields', variant: 'destructive' });
				return;
			}
			if (passwordData.new !== passwordData.confirm) {
				toast({ title: 'Password Mismatch', description: "New password and confirmation don't match", variant: 'destructive' });
				return;
			}
			const validation = validatePassword(passwordData.new);
			if (!validation.isValid) {
				toast({ title: 'Weak Password', description: `Password requirements: ${validation.issues.join(', ')}`, variant: 'destructive' });
				return;
			}
			toast({ title: 'Password Changed', description: 'Password has been updated successfully', variant: 'default' });
			setPasswordData({ current: '', new: '', confirm: '' });
		};

		const handlePasswordInput = (e) => {
			const value = e.target.value;
			setPasswordData((prev) => ({ ...prev, new: value }));
			// Simple strength: length + variety
			let score = 0;
			if (value.length >= 8) score += 1;
			if (/[A-Z]/.test(value)) score += 1;
			if (/[0-9]/.test(value)) score += 1;
			if (/[^A-Za-z0-9]/.test(value)) score += 1;
			setPasswordStrength(score);
		};

		const handleImportSettings = (e) => {
			const file = e.target.files[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = (ev) => {
					setImportedSettings(ev.target.result as string);
					toast({ title: 'Settings Imported (Preview)', description: 'Review and apply imported settings.', variant: 'default' });
				};
				reader.readAsText(file);
			}
		};

		const handleApplyImportedSettings = () => {
			try {
				const parsed = JSON.parse(importedSettings);
				if (parsed && typeof parsed === 'object') {
					Object.entries(parsed).forEach(([section, updates]) => {
						updateSettings(section as keyof typeof settings, updates);
					});
					toast({ title: 'Settings Applied', description: 'Imported settings have been applied.', variant: 'default' });
				}
			} catch {
				toast({ title: 'Invalid File', description: 'Could not parse settings file.', variant: 'destructive' });
			}
		};

	const handleNotificationChange = (key, value) => {
		updateSettings('notifications', { [key]: value });
		toast({ title: 'Notification Settings Updated', description: 'Notification preferences have been saved', variant: 'default' });
	};

	const handlePreferenceChange = (key, value) => {
		updateSettings('preferences', { [key]: value });
		toast({ title: 'Preferences Updated', description: 'Preferences have been saved', variant: 'default' });
	};

	const handlePrivacyChange = (key, value) => {
		updateSettings('privacy', { [key]: value });
		toast({ title: 'Privacy Settings Updated', description: 'Privacy settings have been saved', variant: 'default' });
	};

	const handleDownloadData = () => {
		downloadMockFile('admin-data.json', JSON.stringify({ user, settings }, null, 2));
		toast({ title: 'Data Downloaded', description: 'Your data has been downloaded successfully', variant: 'default' });
	};

	const handleDeleteAccount = () => {
		toast({ title: 'Account Deletion Requested', description: 'Your request has been submitted. You will receive an email with further instructions.', variant: 'default' });
	};

	return (
		<div className="min-h-screen bg-background">
			{/* Banner/Header - matches Recruitment/Dashboard */}
			<header className="py-8 text-center bg-gradient-hero border-b">
				<h1 className="text-4xl font-bold mb-2 text-white">Admin Settings</h1>
				<p className="text-lg opacity-90 mb-4 text-white">Configure system, security, notifications, roles, and preferences</p>
			</header>

			<div className="container py-8">
				<Card className="shadow-soft">
					<CardContent className="p-0">
						<Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
							<TabsList className="grid w-full grid-cols-4 rounded-none border-b">
								<TabsTrigger value="security" className="flex items-center gap-2"><Lock className="h-4 w-4" />Security</TabsTrigger>
								<TabsTrigger value="notifications" className="flex items-center gap-2"><Bell className="h-4 w-4" />Notifications</TabsTrigger>
								<TabsTrigger value="roles" className="flex items-center gap-2"><Shield className="h-4 w-4" />Roles</TabsTrigger>
								<TabsTrigger value="preferences" className="flex items-center gap-2"><Palette className="h-4 w-4" />Preferences</TabsTrigger>
							</TabsList>

							<TabsContent value="security" className="p-6">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									{/* Change Password Card */}
									<Card>
										<CardHeader>
											<CardTitle className="text-lg">Change Password</CardTitle>
											<CardDescription>Update your password to keep your account secure</CardDescription>
										</CardHeader>
										<CardContent className="space-y-4">
											<div className="space-y-2">
												<Label htmlFor="current-password">Current Password</Label>
												<div className="relative">
													<Input id="current-password" type={showPassword ? 'text' : 'password'} value={passwordData.current} onChange={e => setPasswordData({ ...passwordData, current: e.target.value })} />
													<Button type="button" variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2" onClick={() => setShowPassword(!showPassword)}>
														{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
													</Button>
												</div>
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

									{/* Two-Factor Authentication Card */}
									<Card>
										<CardHeader>
											<CardTitle className="text-lg flex items-center gap-2"><Shield className="h-5 w-5 text-primary" />Two-Factor Authentication</CardTitle>
											<CardDescription>Enhance your account security</CardDescription>
										</CardHeader>
										<CardContent className="flex flex-col gap-4">
											<Button variant={settings.security.twoFactorEnabled ? 'default' : 'outline'} onClick={() => updateSettings('security', { twoFactorEnabled: !settings.security.twoFactorEnabled })}>
												{settings.security.twoFactorEnabled ? <ShieldCheck className="h-4 w-4 mr-2" /> : <Shield className="h-4 w-4 mr-2" />}
												{settings.security.twoFactorEnabled ? 'Enabled' : 'Enable 2FA'}
											</Button>
											{settings.security.twoFactorEnabled && (
												<div className="flex flex-col items-center gap-2">
													<div className="rounded bg-white p-4 border w-fit">
														{/* Placeholder for QR code */}
														<span className="text-xs text-muted-foreground">[QR Code Here]</span>
													</div>
													<span className="text-xs text-muted-foreground">Scan this QR code with your authenticator app.</span>
												</div>
											)}
											<span className="text-xs text-muted-foreground">{settings.security.twoFactorEnabled ? 'Your account is protected with 2FA.' : '2FA is currently disabled.'}</span>
										</CardContent>
									</Card>
								</div>

								{/* Login History Card */}
								<div className="mt-8">
									<Card>
										<CardHeader>
											<CardTitle className="text-lg">Recent Login Activity</CardTitle>
											<CardDescription>Review your recent login and security events</CardDescription>
										</CardHeader>
										<CardContent>
											<Table>
												<TableHeader>
													<TableRow>
														<TableHead>Event</TableHead>
														<TableHead>Device</TableHead>
														<TableHead>Location</TableHead>
														<TableHead>Time</TableHead>
														<TableHead>Status</TableHead>
													</TableRow>
												</TableHeader>
												<TableBody>
													{securityEvents.map(event => (
														<TableRow key={event.id}>
															<TableCell>{event.event}</TableCell>
															<TableCell className="text-sm">{event.device}</TableCell>
															<TableCell className="text-sm">{event.location}</TableCell>
															<TableCell className="text-sm">{event.timestamp}</TableCell>
															<TableCell><Badge variant={event.status === 'success' ? 'default' : 'destructive'}>{event.status}</Badge></TableCell>
														</TableRow>
													))}
												</TableBody>
											</Table>
										</CardContent>
									</Card>
								</div>
							</TabsContent>
							<TabsContent value="notifications" className="p-6">
								<Card className="max-w-2xl mx-auto">
									<CardHeader>
										<CardTitle className="text-lg flex items-center gap-2"><Bell className="h-5 w-5" />Notification Settings</CardTitle>
										<CardDescription>Manage your notification preferences</CardDescription>
									</CardHeader>
									<CardContent className="space-y-6">
										<div className="flex items-center justify-between">
											<div>
												<Label htmlFor="email-notifications">Email Notifications</Label>
												<p className="text-sm text-muted-foreground">Receive notifications via email</p>
											</div>
											<Switch id="email-notifications" checked={settings.notifications.emailNotifications} onCheckedChange={checked => handleNotificationChange('emailNotifications', checked)} />
										</div>
										<div className="flex items-center justify-between">
											<div>
												<Label htmlFor="push-notifications">In-App Notifications</Label>
												<p className="text-sm text-muted-foreground">Enable in-app notifications</p>
											</div>
											<Switch id="push-notifications" checked={settings.notifications.pushNotifications} onCheckedChange={checked => handleNotificationChange('pushNotifications', checked)} />
										</div>
										<div>
											<Label className="mb-2 block">Notification Types</Label>
											<div className="flex flex-wrap gap-4">
												<div className="flex items-center gap-2">
													<Switch id="notif-recruitment" checked={settings.notifications.recruitment || false} onCheckedChange={checked => handleNotificationChange('recruitment', checked)} />
													<Label htmlFor="notif-recruitment">Recruitment</Label>
												</div>
												<div className="flex items-center gap-2">
													<Switch id="notif-attendance" checked={settings.notifications.attendance || false} onCheckedChange={checked => handleNotificationChange('attendance', checked)} />
													<Label htmlFor="notif-attendance">Attendance</Label>
												</div>
												<div className="flex items-center gap-2">
													<Switch id="notif-research" checked={settings.notifications.research || false} onCheckedChange={checked => handleNotificationChange('research', checked)} />
													<Label htmlFor="notif-research">Research</Label>
												</div>
												<div className="flex items-center gap-2">
													<Switch id="notif-performance" checked={settings.notifications.performance || false} onCheckedChange={checked => handleNotificationChange('performance', checked)} />
													<Label htmlFor="notif-performance">Performance</Label>
												</div>
											</div>
										</div>
									</CardContent>
								</Card>
							</TabsContent>
							<TabsContent value="roles" className="p-6">
								<Card className="max-w-3xl mx-auto">
									<CardHeader>
										<CardTitle className="text-lg flex items-center gap-2"><Shield className="h-5 w-5" />Manage Roles & Permissions</CardTitle>
										<CardDescription>Assign and update roles for faculty members</CardDescription>
									</CardHeader>
									<CardContent className="space-y-6">
										<Table>
											<TableHeader>
												<TableRow>
													<TableHead>Name</TableHead>
													<TableHead>Email</TableHead>
													<TableHead>Department</TableHead>
													<TableHead>Role</TableHead>
													<TableHead>Action</TableHead>
												</TableRow>
											</TableHeader>
											<TableBody>
												{useStore.getState().faculty.map(faculty => (
													<TableRow key={faculty.id}>
														<TableCell>{faculty.name}</TableCell>
														<TableCell>{faculty.email}</TableCell>
														<TableCell>{faculty.department}</TableCell>
														<TableCell>
															<Select value={faculty.role || 'faculty'} onValueChange={value => useStore.getState().updateFaculty(faculty.id, { role: value as 'admin' | 'faculty' | 'hr' })}>
																<SelectTrigger><SelectValue /></SelectTrigger>
																<SelectContent>
																	<SelectItem value="admin">Admin</SelectItem>
																	<SelectItem value="faculty">Faculty</SelectItem>
																	<SelectItem value="hr">HR</SelectItem>
																</SelectContent>
															</Select>
														</TableCell>
														<TableCell>
															<Button size="sm" variant="outline" onClick={() => {
																useStore.getState().updateFaculty(faculty.id, { role: faculty.role || 'faculty' });
																toast({ title: 'Role Updated', description: `${faculty.name}'s role has been updated.`, variant: 'default' });
															}}>
																Save
															</Button>
														</TableCell>
													</TableRow>
												))}
											</TableBody>
										</Table>
									</CardContent>
								</Card>
							</TabsContent>
							<TabsContent value="preferences" className="p-6">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									{/* General Settings */}
									<Card>
										<CardHeader>
											<CardTitle>General Settings</CardTitle>
											<CardDescription>Change system name, logo, and theme color</CardDescription>
										</CardHeader>
										<CardContent className="space-y-4">
											<div className="space-y-2">
												<Label htmlFor="system-name">System Name</Label>
												<Input id="system-name" value={settings.preferences.systemName || ''} onChange={e => updateSettings('preferences', { ...settings.preferences, systemName: e.target.value })} />
											</div>
											<div className="space-y-2">
												<Label>Logo</Label>
												<div className="flex items-center gap-4">
													{settings.preferences.logo ? (
														<div className="relative">
															<img src={settings.preferences.logo} alt="Logo" className="h-16 w-16 rounded border" />
															<Button size="icon" variant="ghost" className="absolute -top-2 -right-2" onClick={() => updateSettings('preferences', { ...settings.preferences, logo: '' })}><Trash2 className="h-4 w-4" /></Button>
														</div>
													) : (
														<>
															<input type="file" accept="image/*" id="logo-upload" className="hidden" onChange={e => {
																const file = e.target.files[0];
																if (file) {
																	const reader = new FileReader();
																	reader.onload = ev => updateSettings('preferences', { ...settings.preferences, logo: ev.target.result as string });
																	reader.readAsDataURL(file);
																}
															}} />
															<label htmlFor="logo-upload">
																<Button variant="outline"><Upload className="mr-2 h-4 w-4" />Upload Logo</Button>
															</label>
														</>
													)}
												</div>
											</div>
											<div className="space-y-2">
												<Label>Theme Color</Label>
												<input type="color" value={settings.preferences.themeColor || '#6366f1'} onChange={e => { updateSettings('preferences', { ...settings.preferences, themeColor: e.target.value }); toggleTheme(); }} className="w-12 h-8 p-0 border rounded" />
												<span className="ml-2">{settings.preferences.themeColor || '#6366f1'}</span>
											</div>
										</CardContent>
									</Card>

									{/* System Preferences */}
									<Card>
										<CardHeader>
											<CardTitle>System Preferences</CardTitle>
											<CardDescription>Customize your experience</CardDescription>
										</CardHeader>
										<CardContent className="space-y-4">
											<div className="flex items-center justify-between">
												<Label htmlFor="dark-mode">Dark Mode</Label>
												<Switch id="dark-mode" checked={theme === 'dark'} onCheckedChange={() => toggleTheme()} aria-label="Toggle Dark Mode" />
											</div>
											<div className="flex items-center justify-between mt-2">
												<Label htmlFor="high-contrast">High Contrast</Label>
												<Switch id="high-contrast" checked={highContrast} onCheckedChange={checked => { setHighContrast(checked); updateSettings('preferences', { ...settings.preferences, highContrast: checked }); }} aria-label="Toggle High Contrast" />
											</div>
											<div className="flex items-center justify-between mt-2">
												<Label htmlFor="font-choice">Font</Label>
													<select id="font-choice" value={fontChoice} onChange={e => { setFontChoice(e.target.value as 'system' | 'serif' | 'sans-serif' | 'mono'); updateSettings('preferences', { ...settings.preferences, fontChoice: e.target.value as 'system' | 'serif' | 'sans-serif' | 'mono' }); }} aria-label="Font Selection" className="border rounded px-3 py-2 w-32">
													<option value="system">System</option>
													<option value="serif">Serif</option>
													<option value="sans-serif">Sans Serif</option>
													<option value="mono">Monospace</option>
												</select>
											</div>
											<div className="flex items-center justify-between mt-2">
												<Label htmlFor="palette-picker">Custom Palette</Label>
												<input id="palette-picker" type="color" value={customPalette} onChange={e => { setCustomPalette(e.target.value); updateSettings('preferences', { ...settings.preferences, themeColor: e.target.value }); }} aria-label="Custom Color Palette" className="w-12 h-8 p-0 border rounded" />
												<span className="ml-2">{customPalette}</span>
											</div>
											<div className="space-y-2">
												<Label htmlFor="landing-page">Default Landing Page</Label>
												<Select value={settings.preferences.landingPage || 'dashboard'} onValueChange={value => updateSettings('preferences', { ...settings.preferences, landingPage: value as 'dashboard' | 'faculty' | 'recruitment' })}>
													<SelectTrigger><SelectValue /></SelectTrigger>
													<SelectContent>
														<SelectItem value="dashboard">Dashboard</SelectItem>
														<SelectItem value="faculty">Faculty Management</SelectItem>
														<SelectItem value="recruitment">Recruitment</SelectItem>
													</SelectContent>
												</Select>
											</div>
											<div className="flex items-center gap-2 mt-2">
												<Button variant="outline" onClick={handleDownloadData} aria-label="Export Settings"><Download className="mr-2 h-4 w-4 animate-bounce" />Export Settings</Button>
												<input type="file" accept="application/json" className="hidden" id="import-settings" onChange={handleImportSettings} />
												<label htmlFor="import-settings">
													<Button variant="outline" aria-label="Import Settings"><Import className="mr-2 h-4 w-4 animate-spin" />Import Settings</Button>
												</label>
												{importedSettings && <Button size="sm" onClick={handleApplyImportedSettings} aria-label="Apply Imported Settings">Apply Imported</Button>}
											</div>
											{importedSettings && (
												<div className="bg-muted p-2 rounded text-xs max-h-32 overflow-auto border" aria-label="Imported Settings Preview">
													<pre>{importedSettings}</pre>
												</div>
											)}
										</CardContent>
									</Card>
								</div>
							</TabsContent>
						</Tabs>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
