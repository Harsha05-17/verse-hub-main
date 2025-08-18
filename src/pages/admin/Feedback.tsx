import { useState } from 'react';
import {
	MessageSquare,
	Star,
	TrendingUp,
	Users,
	ThumbsUp,
	ThumbsDown,
	Heart,
	Smile,
	Frown,
	BarChart3,
	PieChart,
	Filter,
	Search,
	Calendar,
	Download
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { StatsCard } from '@/components/ui/stats-card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useStore } from '@/store/useStore';
import { useToast } from '@/hooks/use-toast';
import { downloadCSV } from '@/utils/fileUtils';

export default function Feedback() {
	const [selectedTab, setSelectedTab] = useState('overview');
	const [searchTerm, setSearchTerm] = useState('');
	const [filterRating, setFilterRating] = useState('all');
	const [filterCourse, setFilterCourse] = useState('all');
	const [anonymousFeedback, setAnonymousFeedback] = useState(true);
	const { addNotification } = useStore();
	const { toast } = useToast();

	const stats = [
		{ title: 'Total Feedback', value: 342, icon: <MessageSquare className="h-5 w-5" />, description: 'This semester', trend: { value: 15.3, isPositive: true }, variant: 'primary' as const },
		{ title: 'Average Rating', value: '4.7/5.0', icon: <Star className="h-5 w-5" />, description: 'Overall score', trend: { value: 8.2, isPositive: true }, variant: 'success' as const },
		{ title: 'Positive Sentiment', value: '68%', icon: <Smile className="h-5 w-5" />, description: 'Positive feedback', trend: { value: 5.1, isPositive: true }, variant: 'default' as const },
		{ title: 'Courses Reviewed', value: 18, icon: <Users className="h-5 w-5" />, description: 'This semester', trend: { value: 2, isPositive: true }, variant: 'primary' as const }
	];

	// Demo feedback data
	const feedbackData = [
		{ id: 1, student: 'Alice', course: 'CS101', rating: 5, comment: 'Great course!', sentiment: 'positive', date: '2025-08-01', category: 'Course', helpful: 12 },
		{ id: 2, student: 'Bob', course: 'CS201', rating: 4, comment: 'Very informative.', sentiment: 'positive', date: '2025-08-02', category: 'Teaching', helpful: 8 },
		{ id: 3, student: 'Charlie', course: 'CS301', rating: 3, comment: 'Could be better.', sentiment: 'neutral', date: '2025-08-03', category: 'Course', helpful: 3 },
		{ id: 4, student: 'Diana', course: 'CS401', rating: 2, comment: 'Too fast-paced.', sentiment: 'negative', date: '2025-08-04', category: 'Pace', helpful: 1 }
	];

	const filteredFeedback = feedbackData.filter(fb =>
		(filterRating === 'all' || fb.rating === Number(filterRating)) &&
		(filterCourse === 'all' || fb.course === filterCourse) &&
		(searchTerm === '' || fb.comment.toLowerCase().includes(searchTerm.toLowerCase()))
	);


		// Export analytics as CSV
		const handleExportAnalytics = () => {
			const csvRows = [
				'Student,Course,Rating,Comment,Sentiment,Date,Category,Helpful',
				...feedbackData.map(f => `${f.student},${f.course},${f.rating},"${f.comment}",${f.sentiment},${f.date},${f.category},${f.helpful}`)
			];
			const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
			const url = URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = 'feedback-analytics.csv';
			a.click();
			toast({ title: 'Analytics Exported', description: 'Feedback analytics exported as CSV', variant: 'default' });
		};

		const handleExportFeedback = () => {
			downloadCSV(feedbackData, 'feedback');
			toast({ title: 'Exported', description: 'Feedback exported as CSV', variant: 'default' });
		};

	const getRatingStars = (rating: number) => (
		<span className="flex gap-0.5">
			{Array.from({ length: 5 }).map((_, i) =>
				i < rating ? <Star key={i} className="h-4 w-4 text-yellow-500" /> : <Star key={i} className="h-4 w-4 text-gray-300" />
			)}
		</span>
	);

	const getSentimentColor = (sentiment: string) => {
		switch (sentiment) {
			case 'positive': return 'bg-green-100 text-green-700';
			case 'neutral': return 'bg-yellow-100 text-yellow-700';
			case 'negative': return 'bg-red-100 text-red-700';
			default: return 'bg-gray-100 text-gray-700';
		}
	};

	const handleViewFeedback = (id: number) => {
		toast({ title: 'Feedback Details', description: `Viewing feedback #${id}`, variant: 'default' });
	};

	const handleMarkHelpful = (id: number) => {
		toast({ title: 'Marked Helpful', description: `Marked feedback #${id} as helpful`, variant: 'default' });
	};

	return (
		<div className="min-h-screen bg-background">
			{/* Hero Section */}
			<div className="relative overflow-hidden bg-gradient-hero border-b">
				<div className="absolute inset-0 bg-black/10" />
				<div className="relative container py-12">
					<div className="max-w-4xl mx-auto text-center text-white">
						<h1 className="text-4xl font-bold mb-4">Feedback Management</h1>
						<p className="text-lg opacity-90 mb-6">Analyze and respond to student feedback for continuous improvement</p>
						<div className="flex flex-wrap justify-center gap-4">
										<Button size="lg" className="bg-white/20 hover:bg-white/30 border border-white/30 backdrop-blur-sm animate-bounce" onClick={handleExportFeedback}>
											<Download className="mr-2 h-4 w-4" />
											Export Feedback
										</Button>
										<Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/30 text-white animate-pulse" onClick={handleExportAnalytics} aria-label="Export Analytics">
											<BarChart3 className="mr-2 h-4 w-4" />
											Export Analytics
										</Button>
						</div>
					</div>
				</div>
			</div>

			<div className="container py-8 space-y-8">
				{/* Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					{stats.map((stat, index) => (
						<StatsCard key={index} {...stat} />
					))}
				</div>

				{/* Main Content Tabs */}
				<Card className="shadow-soft">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<MessageSquare className="h-5 w-5 text-primary" />
							Feedback Management
						</CardTitle>
						<CardDescription>Monitor and analyze student feedback across all courses</CardDescription>
					</CardHeader>
					<CardContent>
						<Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
							<TabsList className="grid w-full grid-cols-4">
								<TabsTrigger value="overview">Overview</TabsTrigger>
								<TabsTrigger value="feedback">All Feedback</TabsTrigger>
								<TabsTrigger value="analytics">Analytics</TabsTrigger>
								<TabsTrigger value="settings">Settings</TabsTrigger>
							</TabsList>

							{/* Overview Tab */}
							<TabsContent value="overview" className="mt-6">
								<div className="space-y-6">
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										{/* Rating Distribution */}
										<Card>
											<CardHeader>
												<CardTitle className="text-lg">Rating Distribution</CardTitle>
											</CardHeader>
											<CardContent>
												<div className="space-y-3">
													{[5, 4, 3, 2, 1].map((rating) => (
														<div key={rating} className="flex items-center gap-3">
															<div className="flex items-center gap-1 w-16">
																{getRatingStars(rating)}
															</div>
															<Progress value={rating * 20} className="flex-1" />
															<span className="text-sm text-muted-foreground w-8">{Math.floor(Math.random() * 50 + 10)}</span>
														</div>
													))}
												</div>
											</CardContent>
										</Card>

										{/* Sentiment Analysis */}
										<Card>
											<CardHeader>
												<CardTitle className="text-lg">Sentiment Analysis</CardTitle>
											</CardHeader>
											<CardContent>
												<div className="space-y-4">
													<div className="flex items-center justify-between">
														<div className="flex items-center gap-2">
															<Smile className="h-5 w-5 text-green-600" />
															<span>Positive</span>
														</div>
														<span className="font-semibold">68%</span>
													</div>
													<Progress value={68} className="h-2" />
													<div className="flex items-center justify-between">
														<div className="flex items-center gap-2">
															<MessageSquare className="h-5 w-5 text-yellow-600" />
															<span>Neutral</span>
														</div>
														<span className="font-semibold">24%</span>
													</div>
													<Progress value={24} className="h-2" />
													<div className="flex items-center justify-between">
														<div className="flex items-center gap-2">
															<Frown className="h-5 w-5 text-red-600" />
															<span>Negative</span>
														</div>
														<span className="font-semibold">8%</span>
													</div>
													<Progress value={8} className="h-2" />
												</div>
											</CardContent>
										</Card>
									</div>

									{/* Recent Feedback */}
									<Card>
										<CardHeader>
											<CardTitle className="text-lg">Recent Feedback</CardTitle>
										</CardHeader>
										<CardContent>
											<div className="space-y-4">
												{feedbackData.slice(0, 3).map((feedback) => (
													<div key={feedback.id} className="p-4 border rounded-lg">
														<div className="flex items-start justify-between mb-2">
															<div className="flex items-center gap-2">
																<div className="flex">{getRatingStars(feedback.rating)}</div>
																<Badge variant="outline">{feedback.course}</Badge>
															</div>
															<span className="text-sm text-muted-foreground">{feedback.date}</span>
														</div>
														<p className="text-sm mb-2">{feedback.comment}</p>
														<div className="flex items-center justify-between">
															<span className={`text-sm font-medium ${getSentimentColor(feedback.sentiment)}`}>{feedback.sentiment}</span>
															<Button variant="outline" size="sm" onClick={() => handleViewFeedback(feedback.id)}>View Details</Button>
														</div>
													</div>
												))}
											</div>
										</CardContent>
									</Card>
								</div>
							</TabsContent>

							{/* All Feedback Tab */}
							<TabsContent value="feedback" className="mt-6">
								<div className="space-y-6">
									{/* Filters */}
									<div className="flex flex-wrap gap-4">
										<div className="relative">
											<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
											<Input placeholder="Search feedback..." className="pl-10 w-64" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
										</div>
										<Select value={filterRating} onValueChange={setFilterRating}>
											<SelectTrigger className="w-40">
												<SelectValue placeholder="All Ratings" />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="all">All Ratings</SelectItem>
												<SelectItem value="5">5 Stars</SelectItem>
												<SelectItem value="4">4 Stars</SelectItem>
												<SelectItem value="3">3 Stars</SelectItem>
												<SelectItem value="2">2 Stars</SelectItem>
												<SelectItem value="1">1 Star</SelectItem>
											</SelectContent>
										</Select>
										<Select value={filterCourse} onValueChange={setFilterCourse}>
											<SelectTrigger className="w-48">
												<SelectValue placeholder="All Courses" />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="all">All Courses</SelectItem>
												<SelectItem value="CS101">CS101</SelectItem>
												<SelectItem value="CS201">CS201</SelectItem>
												<SelectItem value="CS301">CS301</SelectItem>
											</SelectContent>
										</Select>
										<Button variant="outline" onClick={handleExportFeedback}>
											<Download className="mr-2 h-4 w-4" />
											Export
										</Button>
									</div>

									{/* Feedback List */}
									<div className="space-y-4">
										{filteredFeedback.map((feedback) => (
											<Card key={feedback.id}>
												<CardContent className="p-6">
													<div className="flex items-start justify-between mb-4">
														<div className="flex items-center gap-4">
															<Avatar>
																<AvatarFallback>{feedback.student[0]}</AvatarFallback>
															</Avatar>
															<div>
																<p className="font-medium">{feedback.student}</p>
																<p className="text-sm text-muted-foreground">{feedback.course}</p>
															</div>
														</div>
														<div className="text-right">
															<div className="flex items-center gap-1 mb-1">{getRatingStars(feedback.rating)}</div>
															<p className="text-sm text-muted-foreground">{feedback.date}</p>
														</div>
													</div>
													<p className="mb-4">{feedback.comment}</p>
													<div className="flex items-center justify-between">
														<div className="flex items-center gap-4">
															<Badge variant="outline" className={getSentimentColor(feedback.sentiment)}>{feedback.sentiment}</Badge>
															<Badge variant="secondary">{feedback.category}</Badge>
														</div>
														<div className="flex items-center gap-2">
															<Button variant="outline" size="sm" onClick={() => handleMarkHelpful(feedback.id)}>
																<ThumbsUp className="h-4 w-4 mr-1" />
																Helpful ({feedback.helpful})
															</Button>
															<Button variant="outline" size="sm">
																<ThumbsDown className="h-4 w-4 mr-1" />
																Not Helpful
															</Button>
														</div>
													</div>
												</CardContent>
											</Card>
										))}
									</div>
								</div>
							</TabsContent>

							{/* Analytics Tab */}
							<TabsContent value="analytics" className="mt-6">
								<div className="space-y-6">
									<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
										<Card>
											<CardHeader>
												<CardTitle className="text-lg">Feedback Trends</CardTitle>
											</CardHeader>
											<CardContent>
												<div className="h-64 flex items-center justify-center text-muted-foreground">
													<div className="text-center">
														<BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
														<p>Feedback trends chart would be displayed here</p>
													</div>
												</div>
											</CardContent>
										</Card>
										<Card>
											<CardHeader>
												<CardTitle className="text-lg">Course Comparison</CardTitle>
											</CardHeader>
											<CardContent>
												<div className="h-64 flex items-center justify-center text-muted-foreground">
													<div className="text-center">
														<PieChart className="h-12 w-12 mx-auto mb-4 opacity-50" />
														<p>Course comparison chart would be displayed here</p>
													</div>
												</div>
											</CardContent>
										</Card>
									</div>
								</div>
							</TabsContent>

							{/* Settings Tab */}
							<TabsContent value="settings" className="mt-6">
								<div className="space-y-6">
									<Card>
										<CardHeader>
											<CardTitle className="text-lg">Feedback Settings</CardTitle>
											<CardDescription>Configure how feedback is collected and displayed</CardDescription>
										</CardHeader>
										<CardContent className="space-y-6">
											<div className="flex items-center justify-between">
												<div>
													<Label htmlFor="anonymous">Allow Anonymous Feedback</Label>
													<p className="text-sm text-muted-foreground">Students can submit feedback without revealing their identity</p>
												</div>
												<Switch id="anonymous" checked={anonymousFeedback} onCheckedChange={setAnonymousFeedback} />
											</div>
											<Separator />
											<div className="space-y-4">
												<h4 className="font-medium">Notification Preferences</h4>
												<div className="space-y-3">
													<div className="flex items-center justify-between">
														<Label htmlFor="email-notifications">Email notifications for new feedback</Label>
														<Switch id="email-notifications" defaultChecked />
													</div>
													<div className="flex items-center justify-between">
														<Label htmlFor="weekly-summary">Weekly feedback summary</Label>
														<Switch id="weekly-summary" defaultChecked />
													</div>
													<div className="flex items-center justify-between">
														<Label htmlFor="low-rating-alert">Alert for ratings below 3 stars</Label>
														<Switch id="low-rating-alert" defaultChecked />
													</div>
												</div>
											</div>
											<Separator />
											<Button>Save Settings</Button>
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
