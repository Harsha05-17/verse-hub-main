import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useStore } from '@/store/useStore';

export default function Login() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const navigate = useNavigate();
	const { setUser } = useStore();

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setLoading(true);

		// Admin credentials
		if (email === 'admin@domain.com' && password === 'admin123') {
			localStorage.setItem('isAuthenticated', 'true');
			localStorage.setItem('role', 'admin');
			setUser({
				id: 'admin',
				name: 'Admin User',
				email,
				role: 'admin',
			});
			setLoading(false);
			navigate('/admin/dashboard');
			return;
		}

		// Simulate faculty login (any other credentials)
		if (email && password) {
			localStorage.setItem('isAuthenticated', 'true');
			localStorage.setItem('role', 'faculty');
			setUser({
				id: 'faculty',
				name: email.split('@')[0],
				email,
				role: 'faculty',
			});
			setLoading(false);
			navigate('/faculty/dashboard');
			return;
		}

		setError('Invalid credentials. Please try again.');
		setLoading(false);
	};

		return (
			<div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-50 dark:from-gray-900 dark:via-indigo-950 dark:to-gray-800">
				<Card className="w-full max-w-md animate-fade-in h-auto py-10 px-8 shadow-2xl border border-primary/10 backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 rounded-2xl">
					<CardHeader className="mb-2 flex flex-col items-center">
						<div className="w-14 h-14 mb-3 rounded-xl bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center shadow">
							<span className="text-3xl font-extrabold text-white tracking-tight">FV</span>
						</div>
						<CardTitle className="text-3xl font-extrabold text-center text-indigo-700 dark:text-indigo-300 drop-shadow">Faculty Portal</CardTitle>
						<p className="text-base text-muted-foreground text-center mt-2">Empowering Faculty Management</p>
					</CardHeader>
					<CardContent>
						<form className="space-y-6" onSubmit={handleLogin}>
							<div className="flex flex-col gap-2">
								<label className="block font-semibold text-indigo-700 dark:text-indigo-300">Email</label>
								<Input
									type="email"
									value={email}
									onChange={e => setEmail(e.target.value)}
									placeholder="Enter your email"
									required
									autoFocus
									className="rounded-lg border border-indigo-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/50 bg-white/80 dark:bg-gray-800/80"
								/>
							</div>
							<div className="flex flex-col gap-2">
								<label className="block font-semibold text-indigo-700 dark:text-indigo-300">Password</label>
								<Input
									type="password"
									value={password}
									onChange={e => setPassword(e.target.value)}
									placeholder="Enter your password"
									required
									className="rounded-lg border border-indigo-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200/50 bg-white/80 dark:bg-gray-800/80"
								/>
							</div>
							{error && <div className="text-red-600 text-sm text-center font-semibold rounded-lg bg-red-50 py-2 mb-2 border border-red-200 animate-fade-in">{error}</div>}
							<Button type="submit" className="w-full rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-bold shadow hover:scale-[1.03] transition-transform duration-150" disabled={loading}>
								{loading ? 'Signing in...' : 'Sign In'}
							</Button>
						</form>
						<div className="mt-6 text-center text-sm text-muted-foreground">
							<span>Don&apos;t have an account? </span>
							<a href="/signup" className="text-indigo-600 font-semibold hover:underline">Sign up</a>
						</div>
					</CardContent>
				</Card>
			</div>
		);
}
