import React, { useState, useEffect } from 'react';
import {
  User,
  Lock,
  Bell,
  Palette,
  Shield,
  Monitor,
  Smartphone,
  Eye,
  EyeOff,
  Save,
  Upload,
  Download,
  Trash2,
  AlertCircle,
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

export default function Settings() {
  const { user, theme, settings, updateSettings } = useStore();
  // Apply theme, font size, and high contrast mode immediately when preferences change
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.fontSize = settings.preferences.fontSize === 'large' ? '18px' : settings.preferences.fontSize === 'small' ? '14px' : '16px';
    if (settings.preferences.highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, [theme, settings.preferences.fontSize, settings.preferences.highContrast]);
  const { toast } = useToast();
  
  const [selectedTab, setSelectedTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [profileData, setProfileData] = useState({
    name: settings.profile.name,
    email: settings.profile.email,
    department: settings.profile.department,
    bio: settings.profile.bio
  });

  const securityEvents = [
    {
      id: 1,
      event: 'Password changed',
      timestamp: '2024-11-20 10:30 AM',
      device: 'MacBook Pro - Chrome',
      location: 'University Campus',
      status: 'success'
    },
    {
      id: 2,
      event: 'Login from new device',
      timestamp: '2024-11-19 03:45 PM',
      device: 'iPhone 15 - Safari',
      location: 'Home Network',
      status: 'success'
    },
    {
      id: 3,
      event: 'Failed login attempt',
      timestamp: '2024-11-18 11:22 PM',
      device: 'Unknown - Unknown',
      location: 'Unknown Location',
      status: 'failed'
    }
  ];

  const connectedDevices = [
    {
      id: 1,
      name: 'MacBook Pro',
      type: 'computer',
      browser: 'Chrome 119.0',
      lastActive: '2024-11-20 10:30 AM',
      location: 'University Campus',
      isCurrent: true
    },
    {
      id: 2,
      name: 'iPhone 15',
      type: 'mobile',
      browser: 'Safari Mobile',
      lastActive: '2024-11-19 03:45 PM',
      location: 'Home Network',
      isCurrent: false
    }
  ];

  const handleSaveProfile = () => {
    updateSettings('profile', profileData);
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully",
      variant: "default"
    });
  };

  const handleChangePassword = () => {
    if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
      toast({
        title: "Validation Error",
        description: "Please fill in all password fields",
        variant: "destructive"
      });
      return;
    }

    if (passwordData.new !== passwordData.confirm) {
      toast({
        title: "Password Mismatch",
        description: "New password and confirmation don't match",
        variant: "destructive"
      });
      return;
    }

    const validation = validatePassword(passwordData.new);
    if (!validation.isValid) {
      toast({
        title: "Weak Password",
        description: `Password requirements: ${validation.issues.join(', ')}`,
        variant: "destructive"
      });
      return;
    }

    setPasswordData({ current: '', new: '', confirm: '' });
    toast({
      title: "Password Changed",
      description: "Your password has been updated successfully",
      variant: "default"
    });
  };

  const handleToggle2FA = () => {
    const newValue = !settings.security.twoFactorEnabled;
    updateSettings('security', { twoFactorEnabled: newValue });
    toast({
      title: newValue ? "2FA Enabled" : "2FA Disabled",
      description: newValue ? "Two-factor authentication has been enabled" : "Two-factor authentication has been disabled",
      variant: "default"
    });
  };

  const handleNotificationChange = (key: keyof typeof settings.notifications, value: boolean) => {
    updateSettings('notifications', { [key]: value });
    toast({
      title: "Settings Updated",
      description: "Notification preferences have been saved",
      variant: "default"
    });
  };

  const handlePreferenceChange = <K extends keyof typeof settings.preferences,>(key: K, value: (typeof settings.preferences)[K]) => {
    updateSettings('preferences', { [key]: value });
    toast({
      title: "Preferences Updated",
      description: "Your preferences have been saved",
      variant: "default"
    });
  };

  const handlePrivacyChange = <K extends keyof typeof settings.privacy,>(key: K, value: (typeof settings.privacy)[K]) => {
    updateSettings('privacy', { [key]: value });
    toast({
      title: "Privacy Settings Updated",
      description: "Your privacy settings have been saved",
      variant: "default"
    });
  };

  const handleDownloadData = () => {
    downloadMockFile('my-data.json', JSON.stringify({ user, settings }, null, 2));
    toast({
      title: "Data Downloaded",
      description: "Your data has been downloaded successfully",
      variant: "default"
    });
  };

  const handleDeleteAccount = () => {
    toast({
      title: "Account Deletion Requested",
      description: "Your request has been submitted. You will receive an email with further instructions.",
      variant: "default"
    });
  };

  const handlePhotoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        await handleFileUpload(file);
        toast({
          title: "Photo Updated",
          description: "Your profile photo has been updated successfully",
          variant: "default"
        });
      } catch (error) {
        toast({
          title: "Upload Failed",
          description: "Failed to upload photo",
          variant: "destructive"
        });
      }
    }
  };

  const passwordStrength = passwordData.new ? validatePassword(passwordData.new).strength : 'weak';
  const strengthColors = {
    weak: 'bg-red-500',
    medium: 'bg-yellow-500',
    strong: 'bg-green-500'
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-hero border-b">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative container py-12">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-4xl font-bold mb-4">
              Settings
            </h1>
            <p className="text-lg opacity-90 mb-6">
              Manage your account, security, and preferences
            </p>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <Card className="shadow-soft">
          <CardContent className="p-0">
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5 rounded-none border-b">
                <TabsTrigger value="profile" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Profile
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Security
                </TabsTrigger>
                <TabsTrigger value="notifications" className="flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notifications
                </TabsTrigger>
                <TabsTrigger value="preferences" className="flex items-center gap-2">
                  <Palette className="h-4 w-4" />
                  Preferences
                </TabsTrigger>
                <TabsTrigger value="privacy" className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Privacy
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="p-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={settings.profile.avatar} />
                      <AvatarFallback className="text-lg">
                        {settings.profile.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <Button variant="outline" asChild>
                        <label>
                          <Upload className="mr-2 h-4 w-4" />
                          Upload Photo
                          <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                        </label>
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Remove Photo
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="department">Department</Label>
                      <Select value={profileData.department} onValueChange={(value) => setProfileData({...profileData, department: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Computer Science">Computer Science</SelectItem>
                          <SelectItem value="Mathematics">Mathematics</SelectItem>
                          <SelectItem value="Physics">Physics</SelectItem>
                          <SelectItem value="Chemistry">Chemistry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea 
                      id="bio" 
                      placeholder="Tell us about yourself..."
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    />
                  </div>

                  <Button onClick={handleSaveProfile}>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </TabsContent>

              {/* Security Tab */}
              <TabsContent value="security" className="p-6">
                <div className="space-y-6">
                  {/* Change Password */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Change Password</CardTitle>
                      <CardDescription>Update your password to keep your account secure</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <div className="relative">
                          <Input 
                            id="current-password" 
                            type={showPassword ? "text" : "password"}
                            value={passwordData.current}
                            onChange={(e) => setPasswordData({...passwordData, current: e.target.value})}
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input 
                          id="new-password" 
                          type={showPassword ? "text" : "password"}
                          value={passwordData.new}
                          onChange={(e) => setPasswordData({...passwordData, new: e.target.value})}
                        />
                        {passwordData.new && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Password strength</span>
                              <span className="capitalize">{passwordStrength}</span>
                            </div>
                            <Progress 
                              value={passwordStrength === 'weak' ? 33 : passwordStrength === 'medium' ? 66 : 100} 
                              className={`h-2 ${strengthColors[passwordStrength]}`}
                            />
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input 
                          id="confirm-password" 
                          type={showPassword ? "text" : "password"}
                          value={passwordData.confirm}
                          onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})}
                        />
                      </div>
                      
                      <Button onClick={handleChangePassword}>Update Password</Button>
                    </CardContent>
                  </Card>

                  {/* Two-Factor Authentication */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Two-Factor Authentication</CardTitle>
                      <CardDescription>Add an extra layer of security to your account</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Shield className="h-5 w-5" />
                          <div>
                            <p className="font-medium">
                              {settings.security.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {settings.security.twoFactorEnabled 
                                ? 'Your account is protected with 2FA' 
                                : 'Enable 2FA for enhanced security'
                              }
                            </p>
                          </div>
                        </div>
                        <Switch 
                          checked={settings.security.twoFactorEnabled}
                          onCheckedChange={handleToggle2FA}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Connected Devices */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Connected Devices</CardTitle>
                      <CardDescription>Manage devices that have access to your account</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {connectedDevices.map((device) => (
                          <div key={device.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center gap-3">
                              {device.type === 'computer' ? <Monitor className="h-5 w-5" /> : <Smartphone className="h-5 w-5" />}
                              <div>
                                <p className="font-medium">{device.name}</p>
                                <p className="text-sm text-muted-foreground">{device.browser}</p>
                                <p className="text-xs text-muted-foreground">
                                  Last active: {device.lastActive} • {device.location}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {device.isCurrent && <Badge variant="outline">Current</Badge>}
                              {!device.isCurrent && (
                                <Button variant="outline" size="sm">
                                  Sign Out
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Security Activity */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Recent Security Activity</CardTitle>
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
                          {securityEvents.map((event) => (
                            <TableRow key={event.id}>
                              <TableCell>{event.event}</TableCell>
                              <TableCell className="text-sm">{event.device}</TableCell>
                              <TableCell className="text-sm">{event.location}</TableCell>
                              <TableCell className="text-sm">{event.timestamp}</TableCell>
                              <TableCell>
                                <Badge variant={event.status === 'success' ? 'default' : 'destructive'}>
                                  {event.status}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Notifications Tab */}
              <TabsContent value="notifications" className="p-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Notification Preferences</CardTitle>
                      <CardDescription>Choose how you want to be notified</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="email-notifications">Email Notifications</Label>
                          <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                        </div>
                        <Switch 
                          id="email-notifications"
                          checked={settings.notifications.emailNotifications}
                          onCheckedChange={(checked) => handleNotificationChange('emailNotifications', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="push-notifications">Push Notifications</Label>
                          <p className="text-sm text-muted-foreground">Receive push notifications in browser</p>
                        </div>
                        <Switch 
                          id="push-notifications"
                          checked={settings.notifications.pushNotifications}
                          onCheckedChange={(checked) => handleNotificationChange('pushNotifications', checked)}
                        />
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <h4 className="font-medium">Academic Updates</h4>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="academic-updates">Course and Grade Updates</Label>
                            <p className="text-sm text-muted-foreground">Notifications about course changes and grades</p>
                          </div>
                          <Switch 
                            id="academic-updates"
                            checked={settings.notifications.academicUpdates}
                            onCheckedChange={(checked) => handleNotificationChange('academicUpdates', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="research-alerts">Research Alerts</Label>
                            <p className="text-sm text-muted-foreground">Notifications about research opportunities and publications</p>
                          </div>
                          <Switch 
                            id="research-alerts"
                            checked={settings.notifications.researchAlerts}
                            onCheckedChange={(checked) => handleNotificationChange('researchAlerts', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="performance-reports">Performance Reports</Label>
                            <p className="text-sm text-muted-foreground">Monthly performance and analytics reports</p>
                          </div>
                          <Switch 
                            id="performance-reports"
                            checked={settings.notifications.performanceReports}
                            onCheckedChange={(checked) => handleNotificationChange('performanceReports', checked)}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences" className="p-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Display Preferences</CardTitle>
                      <CardDescription>Customize your viewing experience</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="theme">Theme</Label>
                        <Select value={settings.preferences.theme} onValueChange={(value) => {
                          handlePreferenceChange('theme', value as typeof settings.preferences.theme);
                          // Update Zustand theme value for global effect
                          if (value === 'dark') {
                            document.documentElement.classList.add('dark');
                            updateSettings('preferences', { theme: 'dark' });
                          } else if (value === 'light') {
                            document.documentElement.classList.remove('dark');
                            updateSettings('preferences', { theme: 'light' });
                          } else if (value === 'system') {
                            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                              document.documentElement.classList.add('dark');
                            } else {
                              document.documentElement.classList.remove('dark');
                            }
                            updateSettings('preferences', { theme: 'system' });
                          }
                        }}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="system">System</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="language">Language</Label>
                        <Select value={settings.preferences.language} onValueChange={(value) => handlePreferenceChange('language', value)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="English">English</SelectItem>
                            <SelectItem value="Spanish">Spanish</SelectItem>
                            <SelectItem value="French">French</SelectItem>
                            <SelectItem value="German">German</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="font-size">Font Size</Label>
                        <Select value={settings.preferences.fontSize} onValueChange={(value) => handlePreferenceChange('fontSize', value as typeof settings.preferences.fontSize)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="small">Small</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="large">Large</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="high-contrast">High Contrast Mode</Label>
                          <p className="text-sm text-muted-foreground">Increase contrast for better visibility</p>
                        </div>
                        <Switch 
                          id="high-contrast"
                          checked={settings.preferences.highContrast}
                          onCheckedChange={(checked) => handlePreferenceChange('highContrast', checked)}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Privacy Tab */}
              <TabsContent value="privacy" className="p-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Privacy Settings</CardTitle>
                      <CardDescription>Control your privacy and data sharing preferences</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="profile-visibility">Profile Visibility</Label>
                        <Select value={settings.privacy.profileVisibility} onValueChange={(value) => handlePrivacyChange('profileVisibility', value as typeof settings.privacy.profileVisibility)}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="public">Public</SelectItem>
                            <SelectItem value="department">Department Only</SelectItem>
                            <SelectItem value="private">Private</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="data-sharing">Data Sharing</Label>
                          <p className="text-sm text-muted-foreground">Allow sharing of anonymized data for research</p>
                        </div>
                        <Switch 
                          id="data-sharing"
                          checked={settings.privacy.dataSharing}
                          onCheckedChange={(checked) => handlePrivacyChange('dataSharing', checked)}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="analytics-opt-out">Opt out of Analytics</Label>
                          <p className="text-sm text-muted-foreground">Prevent collection of usage analytics</p>
                        </div>
                        <Switch 
                          id="analytics-opt-out"
                          checked={settings.privacy.analyticsOptOut}
                          onCheckedChange={(checked) => handlePrivacyChange('analyticsOptOut', checked)}
                        />
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <h4 className="font-medium">Data Management</h4>
                        
                        <div className="flex gap-4">
                          <Button variant="outline" onClick={handleDownloadData}>
                            <Download className="mr-2 h-4 w-4" />
                            Download My Data
                          </Button>
                          <Button variant="outline">
                            Request Data Deletion
                          </Button>
                        </div>

                        <div className="p-4 border rounded-lg bg-destructive/10">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                            <div>
                              <h5 className="font-medium text-destructive">Delete Account</h5>
                              <p className="text-sm text-muted-foreground mb-3">
                                Permanently delete your account and all associated data. This action cannot be undone.
                              </p>
                              <Button variant="destructive" size="sm" onClick={handleDeleteAccount}>
                                Delete Account
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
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