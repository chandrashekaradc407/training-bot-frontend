import '../styles/globals.css';
import Link from 'next/link';
import Providers from './providers';

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang='en'>
			<body className='bg-slate-100 text-gray-900'>
				<Providers>
					<div className='flex h-screen bg-slate-100 text-gray-900'>
						{/* Sidebar */}
						<aside className='w-64 border-r p-4 space-y-4'>
							<h1 className='text-xl font-bold'>Training Bot</h1>

							<nav className='flex flex-col gap-2'>
								<Link href='/chat'>💬 Chat</Link>
								<Link href='/quiz'>🧠 Quiz</Link>
								<Link href='/leaderboard'>🏆 Leaderboard</Link>
								<Link href='/recommendations'>📊 Recommendations</Link>
							</nav>
						</aside>

						{/* Main */}
						<main className='flex-1 flex flex-col'>{children}</main>
					</div>
				</Providers>
			</body>
		</html>
	);
}
