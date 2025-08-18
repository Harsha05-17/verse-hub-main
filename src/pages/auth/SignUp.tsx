import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function Signup() {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleSignup = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setLoading(true);

		// Simulate signup logic (could add validation here)
		if (!name || !email || !password) {
			setError('All fields are required.');
			setLoading(false);
			return;
		}

		// Simulate success
		setTimeout(() => {
			setSuccess(true);
			setLoading(false);
			setTimeout(() => navigate('/login'), 1500);
		}, 1000);
	};

	return (
		<Card className="w-full max-w-md mx-auto animate-fade-in">
			<CardHeader>
				<CardTitle className="text-2xl font-bold text-center">Create your FacultyVerse account</CardTitle>
			</CardHeader>
			<CardContent>
				<form className="space-y-6" onSubmit={handleSignup}>
					<div>
						<label className="block mb-1 font-medium">Name</label>
						<Input
							type="text"
							value={name}
							onChange={e => setName(e.target.value)}
							placeholder="Enter your name"
							required
							autoFocus
						/>
					</div>
					<div>
						<label className="block mb-1 font-medium">Email</label>
						<Input
							type="email"
							value={email}
							onChange={e => setEmail(e.target.value)}
							placeholder="Enter your email"
							required
						/>
					</div>
					<div>
						<label className="block mb-1 font-medium">Password</label>
						<Input
							type="password"
							value={password}
							onChange={e => setPassword(e.target.value)}
							placeholder="Create a password"
							required
						/>
					</div>
					{error && <div className="text-red-600 text-sm text-center">{error}</div>}
					{success && <div className="text-green-600 text-sm text-center">Account created successfully! Redirecting...</div>}
					<Button type="submit" className="w-full" disabled={loading}>
						{loading ? 'Creating account...' : 'Sign Up'}
					</Button>
				</form>
				<div className="mt-6 text-center text-sm text-muted-foreground">
					<span>Already have an account? </span>
					<a href="/login" className="text-indigo-600 hover:underline">Sign in</a>
				</div>
			</CardContent>
		</Card>
	);
}
