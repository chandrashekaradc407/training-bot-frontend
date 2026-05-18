export default function StatsCards() {
	const stats = [
		{ title: 'Completed Quizzes', value: 12 },
		{ title: 'Average Score', value: '82%' },
		{ title: 'Rank', value: '#3' },
		{ title: 'Weak Topics', value: 4 },
	];

	return (
		<div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
			{stats.map(s => (
				<div key={s.title} className='border rounded-lg p-4 bg-white dark:bg-gray-900'>
					<div className='text-sm text-gray-500'>{s.title}</div>

					<div className='text-2xl font-bold mt-2'>{s.value}</div>
				</div>
			))}
		</div>
	);
}
