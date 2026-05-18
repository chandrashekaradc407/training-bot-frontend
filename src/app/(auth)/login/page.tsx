'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth.store';
import { login } from '@/services/auth.service';

export default function LoginPage() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const setTokens = useAuthStore(s => s.setTokens);
	const router = useRouter();

	const handleLogin = async () => {
		const res = await login(email, password);

		setTokens(res.accessToken, res.refreshToken);

		router.push('/chat');
	};

	return (
		<div className='flex items-center justify-center h-screen'>
			<div className='p-6 border rounded w-96'>
				<input placeholder='Email' className='w-full border p-2 mb-2' onChange={e => setEmail(e.target.value)} />
				<input placeholder='Password' type='password' className='w-full border p-2 mb-2' onChange={e => setPassword(e.target.value)} />

				<button onClick={handleLogin} className='bg-blue-600 text-white w-full p-2'>
					Login
				</button>
			</div>
		</div>
	);
}
