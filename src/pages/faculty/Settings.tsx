
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../components/ui/tabs';
import { User, Settings as SettingsIcon, Shield, Bell, Eye, FileText, Sparkles, Sliders, Lock } from 'lucide-react';
import { useStore } from '../../store/useStore';

// Modular section components for clarity and extensibility
function Section({ title, description, children, icon }: { title: string; description: string; children: React.ReactNode; icon?: React.ReactNode }) {
	return (
		<Card className="max-w-2xl mx-auto animate-fade-in mb-8">
			<CardHeader className="flex flex-row items-center gap-2">
				{icon}
				<div>
					<CardTitle>{title}</CardTitle>
					<CardDescription>{description}</CardDescription>
				</div>
			</CardHeader>
			<CardContent className="space-y-4">{children}</CardContent>
		</Card>
	);
}


const FacultySettings: React.FC = () => {
	const user = useStore(s => s.user);
	const settings = useStore(s => s.settings);
	const updateSettings = useStore(s => s.updateSettings);
	const [profile, setProfile] = useState(settings.profile);
		const [preferences, setPreferences] = useState({
			...settings.preferences,
			screenReader: settings.preferences.screenReader ?? false,
			textToSpeech: settings.preferences.textToSpeech ?? false,
			notificationSound: settings.preferences.notificationSound ?? false,
			highContrast: settings.preferences.highContrast ?? false,
			customPalette: settings.preferences.customPalette ?? '#6366f1',
			fontChoice: settings.preferences.fontChoice ?? 'system',
		});
	const [privacy, setPrivacy] = useState(settings.privacy);
	const [notification, setNotification] = useState(settings.notifications);
	const [security, setSecurity] = useState(settings.security);
	const [submitted, setSubmitted] = useState<string | null>(null);
	const [newPassword, setNewPassword] = useState('');
	const [passwordChanged, setPasswordChanged] = useState(false);

	// Ensure dark mode is applied consistently
	React.useEffect(() => {
		const applyTheme = (theme: string) => {
			if (theme === 'system') {
				const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
				document.documentElement.classList.toggle('dark', isDark);
			} else {
				document.documentElement.classList.toggle('dark', theme === 'dark');
			}
		};
		applyTheme(preferences.theme);
		// Listen for system theme changes if 'system' is selected
		let mediaQuery: MediaQueryList | null = null;
		if (preferences.theme === 'system') {
			mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
			const handler = (e: MediaQueryListEvent) => {
				document.documentElement.classList.toggle('dark', e.matches);
			};
			mediaQuery.addEventListener('change', handler);
			return () => {
				if (mediaQuery) mediaQuery.removeEventListener('change', handler);
			};
		}
	}, [preferences.theme]);

	// Save handlers with feedback
	function handleSave<K extends keyof typeof settings>(section: K, value: Partial<(typeof settings)[K]>) {
		updateSettings(section, value);
		setSubmitted(section);
		setTimeout(() => setSubmitted(null), 2000);
	}

	// Password change handler
	function handleChangePassword() {
		if (!newPassword) return;
		setSecurity(s => ({ ...s, passwordLastChanged: new Date() }));
		setNewPassword('');
		setPasswordChanged(true);
		setTimeout(() => setPasswordChanged(false), 2000);
	}

	// Export settings handler
	function handleExportSettings() {
		const data = JSON.stringify(settings, null, 2);
		const blob = new Blob([data], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'settings.json';
		a.click();
	}

	// Download audit log handler (mock)
	function handleDownloadAuditLog() {
		const log = [
			'Profile updated - Just now',
			'Password changed - 2 days ago',
			'Privacy settings modified - 1 week ago',
		];
		const blob = new Blob([log.join('\n')], { type: 'text/plain' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'audit-log.txt';
		a.click();
	}

	return (
		<div className="min-h-screen bg-background animate-fade-in">
					<header className="py-10 text-center bg-gradient-to-r from-primary to-secondary border-b shadow-lg animate-fade-in">
						<h1 className="text-4xl font-extrabold mb-2 text-white tracking-tight drop-shadow-lg flex items-center justify-center gap-2">
							<SettingsIcon className="w-8 h-8 text-white/80" /> Settings & Profile
						</h1>
						<div className="text-lg text-white/90">Manage your profile, preferences, and privacy</div>
					</header>
			<div className="container py-10">
			<Tabs defaultValue="profile" className="w-full">
							<TabsList className="mb-6 flex flex-wrap gap-2 w-full rounded-none px-0">
									  <TabsTrigger value="profile" className="flex-1 flex items-center gap-1 justify-center rounded-none px-0"><User className="w-4 h-4" /> Profile</TabsTrigger>
									  <TabsTrigger value="preferences" className="flex-1 flex items-center gap-1 justify-center rounded-none px-0"><Sliders className="w-4 h-4" /> Preferences</TabsTrigger>
									  <TabsTrigger value="privacy" className="flex-1 flex items-center gap-1 justify-center rounded-none px-0"><Lock className="w-4 h-4" /> Privacy</TabsTrigger>
									  <TabsTrigger value="security" className="flex-1 flex items-center gap-1 justify-center rounded-none px-0"><Shield className="w-4 h-4" /> Security</TabsTrigger>
									  <TabsTrigger value="notifications" className="flex-1 flex items-center gap-1 justify-center rounded-none px-0"><Bell className="w-4 h-4" /> Notifications</TabsTrigger>
									  <TabsTrigger value="accessibility" className="flex-1 flex items-center gap-1 justify-center rounded-none px-0"><Eye className="w-4 h-4" /> Accessibility</TabsTrigger>
									  <TabsTrigger value="audit" className="flex-1 flex items-center gap-1 justify-center rounded-none px-0"><FileText className="w-4 h-4" /> Audit Logs</TabsTrigger>
								</TabsList>
								<TabsContent value="profile">
									<Section title="Profile" description="Update your personal information" icon={<User className="text-primary" />}>
										<Input type="text" placeholder="Name" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />
										<Input type="email" placeholder="Email" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} />
										<Input type="text" placeholder="Department" value={profile.department} onChange={e => setProfile(p => ({ ...p, department: e.target.value }))} />
										<Textarea placeholder="Bio" value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
										<Button onClick={() => handleSave('profile', profile)} aria-label="Save Profile">Save Profile</Button>
										{submitted === 'profile' && <div className="text-green-600 animate-pulse">Profile updated!</div>}
									</Section>
								</TabsContent>
								<TabsContent value="preferences">
									<Section title="Preferences" description="Customize your experience" icon={<Sliders className="text-primary" />}>
										<div className="flex flex-col md:flex-row gap-4 items-center">
											<div className="flex-1">
												<label className="block font-semibold mb-1" htmlFor="theme-select">Theme</label>
												<select id="theme-select" className="border rounded px-3 py-2 w-full" value={preferences.theme} onChange={e => {
													setPreferences(p => ({ ...p, theme: e.target.value as 'light' | 'dark' | 'system' }));
												}} aria-label="Theme Selection">
													<option value="light">Light</option>
													<option value="dark">Dark</option>
													<option value="system">System</option>
												</select>
												<div className="mt-2 flex gap-2" aria-label="Theme Preview">
													<span className="w-6 h-6 rounded bg-white border" title="Light"></span>
													<span className="w-6 h-6 rounded bg-gray-900 border" title="Dark"></span>
													<span className="w-6 h-6 rounded bg-gradient-to-br from-primary to-secondary border" title="System"></span>
												</div>
											</div>
											<div className="flex-1">
												<label className="block font-semibold mb-1" htmlFor="font-select">Font</label>
												<select id="font-select" className="border rounded px-3 py-2 w-full" value={preferences.fontChoice} onChange={e => setPreferences(p => ({ ...p, fontChoice: e.target.value }))} aria-label="Font Selection">
													<option value="system">System</option>
													<option value="serif">Serif</option>
													<option value="sans-serif">Sans Serif</option>
													<option value="mono">Monospace</option>
												</select>
											</div>
											<div className="flex-1">
												<label className="block font-semibold mb-1" htmlFor="palette-picker">Custom Palette</label>
												<input id="palette-picker" type="color" value={preferences.customPalette} onChange={e => setPreferences(p => ({ ...p, customPalette: e.target.value }))} aria-label="Custom Color Palette" className="w-12 h-8 p-0 border rounded" />
												<span className="ml-2">{preferences.customPalette}</span>
											</div>
										</div>
										<Input type="text" placeholder="Language" value={preferences.language} onChange={e => setPreferences(p => ({ ...p, language: e.target.value }))} aria-label="Language" />
										<label className="flex items-center gap-2" htmlFor="high-contrast-toggle">
											<input id="high-contrast-toggle" type="checkbox" checked={preferences.highContrast} onChange={e => setPreferences(p => ({ ...p, highContrast: e.target.checked }))} aria-label="High Contrast Mode" />
											High Contrast Mode
										</label>
										<label className="flex items-center gap-2" htmlFor="notification-sound-toggle">
											<input id="notification-sound-toggle" type="checkbox" checked={preferences.notificationSound ?? false} onChange={e => setPreferences(p => ({ ...p, notificationSound: e.target.checked }))} aria-label="Enable Notification Sound" />
											Enable Notification Sound
										</label>
										<Button onClick={() => handleSave('preferences', preferences)} aria-label="Save Preferences">Save Preferences</Button>
										{submitted === 'preferences' && <div className="text-green-600 animate-pulse" role="status">Preferences updated!</div>}
									</Section>
								</TabsContent>
								<TabsContent value="privacy">
									<Section title="Privacy" description="Control your data and visibility" icon={<Lock className="text-primary" />}>
							<select className="border rounded px-3 py-2 w-full" value={privacy.profileVisibility} onChange={e => setPrivacy(p => ({ ...p, profileVisibility: e.target.value as 'public' | 'private' | 'department' }))}>
								<option value="public">Public</option>
								<option value="private">Private</option>
								<option value="department">Department Only</option>
							</select>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={privacy.dataSharing} onChange={e => setPrivacy(p => ({ ...p, dataSharing: e.target.checked }))} />
								Allow data sharing
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={privacy.analyticsOptOut} onChange={e => setPrivacy(p => ({ ...p, analyticsOptOut: e.target.checked }))} />
								Opt out of analytics
							</label>
							<Button onClick={() => handleSave('privacy', privacy)} aria-label="Save Privacy Settings">Save Privacy Settings</Button>
							{submitted === 'privacy' && <div className="text-green-600 animate-pulse">Privacy updated!</div>}
						</Section>
					</TabsContent>
								<TabsContent value="security">
								<Section title="Security" description="Manage your security settings" icon={<Shield className="text-primary" />}>
								<label className="flex items-center gap-2">
								<input type="checkbox" checked={security.twoFactorEnabled} onChange={e => setSecurity(s => ({ ...s, twoFactorEnabled: e.target.checked }))} />
								Two-factor authentication
								</label>
								<div className="text-xs text-muted-foreground">
								Last password change: {security.passwordLastChanged instanceof Date ? security.passwordLastChanged.toLocaleDateString() : security.passwordLastChanged}
								</div>
								<div className="flex flex-col md:flex-row gap-2 mt-2">
								<Input type="password" placeholder="New Password" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
								<Button variant="outline" onClick={handleChangePassword} disabled={!newPassword}>Change Password</Button>
								</div>
								{passwordChanged && <div className="text-green-600 animate-pulse">Password changed!</div>}
								<Button onClick={() => handleSave('security', security)} aria-label="Save Security Settings">Save Security Settings</Button>
								{submitted === 'security' && <div className="text-green-600 animate-pulse">Security updated!</div>}
								</Section>
								</TabsContent>
								<TabsContent value="notifications">
									<Section title="Notifications" description="Choose which notifications you want to receive" icon={<Bell className="text-primary" />}>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.emailNotifications} onChange={e => setNotification(n => ({ ...n, emailNotifications: e.target.checked }))} />
								Email notifications
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.pushNotifications} onChange={e => setNotification(n => ({ ...n, pushNotifications: e.target.checked }))} />
								Push notifications
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.academicUpdates} onChange={e => setNotification(n => ({ ...n, academicUpdates: e.target.checked }))} />
								Academic updates
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.researchAlerts} onChange={e => setNotification(n => ({ ...n, researchAlerts: e.target.checked }))} />
								Research alerts
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.performanceReports} onChange={e => setNotification(n => ({ ...n, performanceReports: e.target.checked }))} />
								Performance reports
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.recruitment} onChange={e => setNotification(n => ({ ...n, recruitment: e.target.checked }))} />
								Recruitment notifications
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.attendance} onChange={e => setNotification(n => ({ ...n, attendance: e.target.checked }))} />
								Attendance notifications
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.research} onChange={e => setNotification(n => ({ ...n, research: e.target.checked }))} />
								Research notifications
							</label>
							<label className="flex items-center gap-2">
								<input type="checkbox" checked={notification.performance} onChange={e => setNotification(n => ({ ...n, performance: e.target.checked }))} />
								Performance notifications
							</label>
							<Button onClick={() => handleSave('notifications', notification)} aria-label="Save Notification Settings">Save Notification Settings</Button>
							{submitted === 'notifications' && <div className="text-green-600 animate-pulse">Notifications updated!</div>}
						</Section>
					</TabsContent>
					<TabsContent value="accessibility">
					<Section title="Accessibility" description="Customize accessibility options for a better experience" icon={<Eye className="text-blue-500" />}>
					<label className="flex items-center gap-2">
					<input type="checkbox" checked={preferences.highContrast} onChange={e => setPreferences(p => ({ ...p, highContrast: e.target.checked }))} />
					High Contrast Mode
					</label>
					<label className="flex items-center gap-2">
					<input type="checkbox" checked={preferences.screenReader} onChange={e => setPreferences(p => ({ ...p, screenReader: e.target.checked }))} />
					Enable Screen Reader Support
					</label>
					<label className="flex items-center gap-2">
					<input type="checkbox" checked={preferences.textToSpeech} onChange={e => setPreferences(p => ({ ...p, textToSpeech: e.target.checked }))} />
					Enable Text-to-Speech
					</label>
					<Button onClick={() => handleSave('preferences', preferences)} aria-label="Save Accessibility Settings">Save Accessibility Settings</Button>
					{submitted === 'preferences' && <div className="text-green-600 animate-pulse">Accessibility updated!</div>}
					</Section>
					</TabsContent>
					<TabsContent value="audit">
					<Section title="Audit Logs" description="Track changes and access history (coming soon)" icon={<FileText className="text-gray-500" />}>
					<ul className="h-20 bg-muted-foreground/10 rounded p-2 overflow-y-auto text-xs divide-y">
					<li className="py-1 flex justify-between"><span>Profile updated</span><span className="text-muted-foreground ml-2">Just now</span></li>
					<li className="py-1 flex justify-between"><span>Password changed</span><span className="text-muted-foreground ml-2">2 days ago</span></li>
					<li className="py-1 flex justify-between"><span>Privacy settings modified</span><span className="text-muted-foreground ml-2">1 week ago</span></li>
					</ul>
					<div className="mt-4 flex gap-2">
					<Button variant="outline" onClick={handleExportSettings}>Export Settings</Button>
					<Button variant="outline" onClick={handleDownloadAuditLog}>Download Audit Log</Button>
					</div>
					</Section>
					</TabsContent>
				</Tabs>
			</div>
		</div>
	);
};

export default FacultySettings;
