'use client';

import ScoreHistory from './ScoreHistory';
import StatsCards from './StatsCards';

export default function AnalyticsDashboard() {
	return (
		<div className='p-6 space-y-6'>
			<StatsCards />
			<ScoreHistory />
		</div>
	);
}
