'use client';

export default function ScoreHistory() {
	const scores = [20, 40, 60, 70, 90];

	return (
		<div className='border rounded-lg p-6 bg-white dark:bg-gray-900'>
			<h2 className='text-lg font-semibold mb-4'>Score Trend</h2>

			<div className='flex items-end gap-4 h-48'>
				{scores.map((score, i) => (
					<div
						key={i}
						className='bg-blue-600 w-12'
						style={{
							height: `${score}%`,
						}}
					/>
				))}
			</div>
		</div>
	);
}
