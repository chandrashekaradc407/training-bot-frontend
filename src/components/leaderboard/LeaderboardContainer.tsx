'use client';

import { getLeaderboard } from '@/services/leaderboard.service';
import { useEffect, useState } from 'react';
import LeaderboardTable from './LeaderboardTable';
export default function LeaderboardContainer() {
	const [leaders, setLeaders] = useState([]);

	useEffect(() => {
		loadLeaderboard();
	}, []);

	const loadLeaderboard = async () => {
		const data = await getLeaderboard();
		setLeaders(data);
	};

	return (
		<div className='p-6'>
			<h1 className='text-2xl font-bold mb-6'>🏆 Leaderboard</h1>

			<LeaderboardTable data={leaders} />
		</div>
	);
}
